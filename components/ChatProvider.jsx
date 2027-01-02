'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { TAWK_PROPERTY_ID, TAWK_WIDGET_ID, tawkConfigured } from '@/lib/chat';

const ChatContext = createContext(null);

export function useChat() {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error('useChat must be used inside <ChatProvider>');
  return ctx;
}

export default function ChatProvider({ children }) {
  const [chatReady, setChatReady] = useState(false);

  useEffect(() => {
    if (!tawkConfigured) return undefined;

    window.Tawk_API = window.Tawk_API || {};
    window.Tawk_LoadStart = new Date();
    window.Tawk_API.onLoad = () => {
      setChatReady(true);
      window.Tawk_API.hideWidget?.();
    };

    const existingScript = document.querySelector('script[src*="embed.tawk.to"]');
    if (existingScript) {
      setChatReady(true);
      return undefined;
    }

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://embed.tawk.to/${TAWK_PROPERTY_ID}/${TAWK_WIDGET_ID}`;
    script.charset = 'UTF-8';
    script.setAttribute('crossorigin', '*');
    document.body.appendChild(script);

    return undefined;
  }, []);

  const openChat = useCallback((topic) => {
    if (topic) {
      window.sessionStorage.setItem('chatTopic', topic);
    }

    if (window.Tawk_API?.maximize) {
      window.Tawk_API.showWidget?.();
      window.Tawk_API.maximize();
      return;
    }

    if (!chatReady) {
      window.location.href = 'tel:+18884259967';
    }
  }, [chatReady]);

  const value = useMemo(
    () => ({
      openChat,
      toast: { open: false, text: '', href: null },
      closeToast: () => {},
      presence: null,
    }),
    [openChat]
  );

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}
