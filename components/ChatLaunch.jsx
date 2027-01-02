'use client';

import { useChat } from './ChatProvider';

export default function ChatLaunch() {
  const { openChat } = useChat();
  return (
    <button
      className="chat-launch"
      onClick={() => openChat('I would like to speak with a friendly travel specialist.', 'Floating chat button')}
      aria-label="Start a chat with Airfare Travel"
    >
      <span className="chat-launch-dot" aria-hidden="true">
        <svg fill="none" height="22" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" width="22">
          <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H6l-3 2v-6.5A7.5 7.5 0 1 1 20 11.5Z"></path>
        </svg>
      </span>
      <span className="chat-launch-copy">
        <strong>Chat</strong>
        <small>Talk with a specialist</small>
      </span>
    </button>
  );
}
