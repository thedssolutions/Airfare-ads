'use client';

import { useChat } from './ChatProvider';

export default function MobileBar() {
  const { openChat } = useChat();
  return (
    <div className="mobilebar">
      <div className="mobilebar-panel">
        <a
          className="mobile-chat-cta"
          href="tel:+18884259967"
          aria-label="Call Airfare Travel at +1 888 425 9967"
        >
          <svg aria-hidden="true" fill="none" height="38" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="38">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.69 2.78a2 2 0 0 1-.45 2.11L8.09 9.87a16 16 0 0 0 6 6l1.26-1.26a2 2 0 0 1 2.11-.45c.88.33 1.82.56 2.78.69A2 2 0 0 1 22 16.92Z"></path>
          </svg>
          <span className="mobile-call-divider" aria-hidden="true" />
          <span className="mobile-call-copy">
            <strong>Call with a Specialist</strong>
            <small>+1 888 425 9967</small>
          </span>
        </a>
        <button
          className="mobile-chat-button"
          type="button"
          aria-label="Chat with Airfare Travel"
          onClick={() => openChat('I would like to speak with a friendly travel specialist.', 'Mobile sticky chat button')}
        >
          <svg aria-hidden="true" fill="none" height="34" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="34">
            <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H6l-3 2v-6.5A7.5 7.5 0 1 1 20 11.5Z" />
            <path d="M8 11.5h.01M12 11.5h.01M16 11.5h.01" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}
