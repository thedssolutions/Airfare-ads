'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  TAWK_PROPERTY_ID,
  TAWK_WIDGET_ID,
  buildChatEmail,
  presenceCopy,
  tawkConfigured,
} from '@/lib/chat';

const ChatContext = createContext(null);

export function useChat() {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error('useChat must be used inside <ChatProvider>');
  return ctx;
}

let tawkStarted = false; // guards against double-loading (React strict mode / remounts)

export default function ChatProvider({ children }) {
  const readyRef = useRef(false);
  const pendingRef = useRef(null);
  const timerRef = useRef(null);

  // presence: null = still checking, otherwise 'online' | 'away' | 'offline'
  const [presence, setPresence] = useState(null);
  const [toast, setToast] = useState({ open: false, text: 'Connecting to chat…', href: null });

  const showToast = useCallback((text, href) => {
    setToast({ open: true, text, href: href || null });
  }, []);

  const closeToast = useCallback(() => {
    setToast((t) => ({ ...t, open: false }));
  }, []);

  const openLiveChat = useCallback((topic, source) => {
    const api = window.Tawk_API;
    const context = String(topic || 'I would like help planning my journey.').slice(0, 240);
    if (!api || !readyRef.current || typeof api.maximize !== 'function') return false;

    // Custom attributes help agents identify the page and visitor's enquiry topic.
    if (typeof api.setAttributes === 'function') {
      try {
        api.setAttributes(
          {
            'enquiry-topic': context,
            'page-source': String(source || 'Airfare Travel main website').slice(0, 120),
          },
          function () {}
        );
      } catch (e) {
        /* Chat still opens if custom attributes are unavailable. */
      }
    }
    if (typeof api.showWidget === 'function') api.showWidget();
    api.maximize();

    // Prefill only; the visitor reviews, edits, and sends the message themselves.
    if (typeof api.setChatInputMessage === 'function') {
      window.setTimeout(function () {
        try {
          api.setChatInputMessage(context, function () {});
        } catch (e) {
          /* Do not block chat if prefill is unavailable. */
        }
      }, 350);
    }
    return true;
  }, []);

  const openChat = useCallback(
    (topic, source) => {
      const context = String(topic || 'I would like help planning my journey.').slice(0, 240);
      const pageSource = source || 'Airfare Travel main website';
      window.pendingAirfareChatTopic = context;
      if (readyRef.current) {
        openLiveChat(context, pageSource);
        return;
      }
      if (tawkConfigured) {
        pendingRef.current = { topic: context, source: pageSource };
        showToast('Connecting you to the chat window…', null);
        return;
      }
      // No chat account connected: go straight to an email draft, not a fake chat panel.
      window.location.href = buildChatEmail(context);
    },
    [openLiveChat, showToast]
  );

  // Load the Tawk.to widget once.
  useEffect(() => {
    if (!tawkConfigured || tawkStarted) return;
    tawkStarted = true;

    window.Tawk_API = window.Tawk_API || {};
    window.Tawk_LoadStart = new Date();

    window.Tawk_API.onBeforeLoad = function () {
      if (typeof window.Tawk_API.hideWidget === 'function') window.Tawk_API.hideWidget();
    };

    window.Tawk_API.onLoad = function () {
      readyRef.current = true;
      if (typeof window.Tawk_API.hideWidget === 'function') window.Tawk_API.hideWidget();
      try {
        if (typeof window.Tawk_API.getStatus === 'function') setPresence(window.Tawk_API.getStatus());
      } catch (e) {}
      if (timerRef.current) window.clearTimeout(timerRef.current);
      if (pendingRef.current) {
        const pending = pendingRef.current;
        pendingRef.current = null;
        closeToast();
        openLiveChat(pending.topic, pending.source);
      }
    };

    window.Tawk_API.onStatusChange = function (status) {
      setPresence(status);
    };

    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://embed.tawk.to/' + TAWK_PROPERTY_ID + '/' + TAWK_WIDGET_ID;
    script.charset = 'UTF-8';
    script.setAttribute('crossorigin', '*');
    script.onerror = function () {
      readyRef.current = false;
      setPresence('offline');
      const pending = pendingRef.current;
      if (pending) {
        pendingRef.current = null;
        showToast(
          'Live chat could not load in this browser. You can email your question instead.',
          buildChatEmail(pending.topic)
        );
      }
    };
    document.head.appendChild(script);

    // If a network filter or slow connection prevents the widget from loading,
    // offer a clear email fallback instead of a permanent loading message.
    timerRef.current = window.setTimeout(function () {
      if (!readyRef.current && pendingRef.current) {
        const pending = pendingRef.current;
        pendingRef.current = null;
        showToast(
          'Live chat is taking longer to load. You can email your question instead.',
          buildChatEmail(pending.topic)
        );
      }
    }, 15000);
  }, [closeToast, openLiveChat, showToast]);

  const value = useMemo(
    () => ({
      openChat,
      toast,
      closeToast,
      presence: presence === null ? null : presenceCopy(presence),
    }),
    [openChat, toast, closeToast, presence]
  );

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}
