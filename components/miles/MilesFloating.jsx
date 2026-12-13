'use client';

import { useChat } from '../ChatProvider';

// Floating chat button (desktop) + sticky mobile bar.
export default function MilesFloating() {
  const { openChat, presence } = useChat();
  return (
    <>
      <button
        aria-label="Talk to a specialist about miles and points"
        className="chat-float"
        onClick={() => openChat('I would like help using my miles or points.', 'Mobile rewards chat button')}
      >
        <span className="bubble">
          <svg fill="none" height="22" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" width="22">
            <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H6l-3 2v-6.5A7.5 7.5 0 1 1 20 11.5Z"></path>
          </svg>
        </span>
        <span>
          <strong>Need help with your points?</strong>
          <small>Ask us anything — no pressure</small>
          <small data-chat-presence>{presence ? presence.label : 'Start a conversation'}</small>
        </span>
        <span className="arrow">→</span>
      </button>
    </>
  );
}
