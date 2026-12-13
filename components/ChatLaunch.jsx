'use client';

import { useChat } from './ChatProvider';

export default function ChatLaunch() {
  const { openChat, presence } = useChat();
  return (
    <button
      className="chat-launch"
      onClick={() => openChat('I would like to speak with a friendly travel specialist.', 'Floating chat button')}
      aria-label="Open a conversation with Airfare Travel"
    >
      <span className="chat-launch-dot" aria-hidden="true">◌</span>
      <span className="chat-launch-copy">
        <strong>Need a hand planning?</strong>
        <small>Ask us anything — no pressure</small>
        <small data-chat-presence>{presence ? presence.label : 'Start a conversation'}</small>
      </span>
      <span className="chat-launch-arrow" aria-hidden="true">→</span>
    </button>
  );
}
