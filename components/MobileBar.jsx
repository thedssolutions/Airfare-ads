'use client';

import { useChat } from './ChatProvider';

export default function MobileBar() {
  const { openChat } = useChat();
  return (
    <div className="mobilebar">
      <button
        className="mobile-chat-cta"
        onClick={() => openChat('I would like to chat with a friendly travel specialist.', 'Mobile sticky chat button')}
      >
        <span className="mobile-chat-icon" aria-hidden="true">◌</span>
        <span>
          <strong>Chat with a specialist</strong>
          <small>Ask us anything — no pressure</small>
        </span>
        <span aria-hidden="true">→</span>
      </button>
    </div>
  );
}
