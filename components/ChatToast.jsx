'use client';

import { useChat } from './ChatProvider';

export default function ChatToast() {
  const { toast, closeToast } = useChat();
  return (
    <div className="chat-toast" id="chatToast" role="status" aria-live="polite" hidden={!toast.open}>
      <span data-chat-toast-text>{toast.text}</span>
      <a data-chat-toast-link href={toast.href || 'mailto:info@airfare-travel.com'} hidden={!toast.href}>
        Email us instead
      </a>
      <button className="chat-toast-close" type="button" onClick={closeToast} aria-label="Dismiss">
        ×
      </button>
    </div>
  );
}
