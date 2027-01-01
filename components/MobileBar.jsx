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
        <svg aria-hidden="true" fill="none" height="24" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" width="24">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.69 2.78a2 2 0 0 1-.45 2.11L8.09 9.87a16 16 0 0 0 6 6l1.26-1.26a2 2 0 0 1 2.11-.45c.88.33 1.82.56 2.78.69A2 2 0 0 1 22 16.92Z"></path>
        </svg>
        <span>
          <strong>Call with a Specialist</strong>
          <small style={{ fontWeight: 900, color: '#5B3510', fontSize: '18px', letterSpacing: '0.02em' }}>+1 888 425 9967</small>
        </span>
        <span aria-hidden="true">→</span>
      </button>
    </div>
  );
}
