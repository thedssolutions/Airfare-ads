'use client';

import { useChat } from './ChatProvider';

export default function WelcomeChat() {
  const { openChat } = useChat();
  return (
    <section className="wrap welcome-chat" aria-labelledby="welcomeChatTitle">
      <div className="welcome-chat-copy">
        <span className="eyebrow">A FRIENDLY FIRST STEP</span>
        <h2 id="welcomeChatTitle">Not sure what to ask? That's perfectly fine.</h2>
        <p>
          Start wherever you are. The chat opens directly. Tell us what is on your mind and take the conversation one step
          at a time.
        </p>
        <div className="welcome-points">
          <span>No booking commitment</span>
          <span>Plain-language guidance</span>
          <span>Family can join the discussion</span>
        </div>
      </div>
      <button
        className="welcome-chat-action"
        onClick={() => openChat('I am not sure where to start. Please guide me.', 'Welcome invitation')}
      >
        <span className="welcome-chat-symbol" aria-hidden="true">◌</span>
        <span className="welcome-chat-label">
          <strong>Start with one question</strong>
          <small>Chat opens directly — no booking pressure</small>
        </span>
        <span className="welcome-chat-arrow" aria-hidden="true">→</span>
      </button>
    </section>
  );
}
