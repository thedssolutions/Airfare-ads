'use client';

import { createContext, useCallback, useContext, useMemo } from 'react';

const ChatContext = createContext(null);

export function useChat() {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error('useChat must be used inside <ChatProvider>');
  return ctx;
}

export default function ChatProvider({ children }) {
  const openChat = useCallback(() => {
    window.location.href = 'tel:+18884259967';
  }, []);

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
