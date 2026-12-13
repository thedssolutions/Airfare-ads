'use client';

import { useChat } from './ChatProvider';

export default function FinalCta() {
  const { openChat } = useChat();
  return (
    <section className="wrap">
      <div className="cta-band">
        <div>
          <div className="eyebrow">Your next journey starts here</div>
          <h2>Your next journey starts with one conversation.</h2>
          <p className="muted">Tell us where you want to go. We'll help you explore the available options.</p>
        </div>
        <button className="btn" onClick={() => openChat('I would like to talk through my travel plans.', 'Final page invitation')}>
          Talk through my travel plans
        </button>
      </div>
    </section>
  );
}
