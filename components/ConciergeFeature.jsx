'use client';

import { useChat } from './ChatProvider';

export default function ConciergeFeature() {
  const { openChat } = useChat();
  return (
    <section className="concierge-feature wrap" id="human-concierge" aria-labelledby="humanConciergeTitle">
      <div className="concierge-visual">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/img_1.webp"
          alt="A travel specialist helping an older couple discuss their journey"
          loading="lazy"
          decoding="async"
        />
        <div className="concierge-photo-caption">
          Illustrative travel-support image; not a portrait of an Airfare Travel employee.
        </div>
      </div>
      <div className="concierge-copy">
        <div className="eyebrow">A human first step</div>
        <h2 id="humanConciergeTitle">A real conversation can make travel feel <em>simpler.</em></h2>
        <p>
          Travel details can feel like a lot to work through. Start with one question and tell us what matters to you. Our
          travel assistance team can help explain available choices in everyday language — without rushing you into a
          decision.
        </p>
        <div className="concierge-proof">
          <span>Patient explanations</span>
          <span>Family welcome</span>
          <span>No pressure to book</span>
        </div>
        <button
          className="btn"
          onClick={() =>
            openChat('I would like to talk through my travel plans one question at a time.', 'Human concierge feature')
          }
        >
          <span>Call Now — <strong>+1 888 425 9967</strong></span>{' '}
          <span aria-hidden="true">→</span>
        </button>
        <p className="agent-photo-note">
          The photograph is illustrative and does not identify a specific Airfare Travel team member.
        </p>
      </div>
    </section>
  );
}
