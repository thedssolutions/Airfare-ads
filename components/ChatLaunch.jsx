'use client';

import { useChat } from './ChatProvider';

export default function ChatLaunch() {
  const { openChat } = useChat();
  return (
    <button
      className="chat-launch"
      onClick={() => openChat('I would like to speak with a friendly travel specialist.', 'Floating chat button')}
      aria-label="Call Airfare Travel now"
    >
      <span className="chat-launch-dot" aria-hidden="true">◌</span>
      <span className="chat-launch-copy">
        <strong>Need a hand planning?</strong>
        <small style={{ fontWeight: 800, fontSize: '15px', color: '#7A4D18' }}>📞 +1 888 425 9967</small>
      </span>
      <span className="chat-launch-arrow" aria-hidden="true">→</span>
    </button>
  );
}
