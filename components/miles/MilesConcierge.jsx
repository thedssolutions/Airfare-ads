'use client';

import { useChat } from '../ChatProvider';

export default function MilesConcierge() {
  const { openChat } = useChat();

  return (
    <section aria-labelledby="milesConciergeTitle" className="concierge-feature wrap" id="human-concierge">
      <div className="concierge-visual">
        <img alt="A travel specialist helping an older couple discuss their journey" loading="lazy" decoding="async" src="/images/img_1.webp" />
        <div className="concierge-photo-caption">
          Illustrative travel-support image; not a portrait of an Airfare Travel employee.
        </div>
      </div>
      <div className="concierge-copy">
        <div className="eyebrow">
          Friendly help with your rewards
        </div>
        <h2 id="milesConciergeTitle">
          You earned the points. We'll help you understand the
          {' '}
          <em>
            possibilities.
          </em>
        </h2>
        <p>
          Reward programs can be complicated. Start with what you know — even if all you know is that you have some miles or points saved. We can talk through the questions to ask and the rules that need checking.
        </p>
        <div className="concierge-proof">
          <span>
            Plain-language guidance
          </span>
          <span>
            Family welcome
          </span>
          <span>
            No pressure to redeem
          </span>
        </div>
        <button className="btn" onClick={() => openChat('I have some miles or points and would like help understanding my options.','Miles human concierge feature')}>
          <strong>Call Now — +1 888 425 9967</strong>
          {' '}
          <span aria-hidden="true">
            →
          </span>
        </button>
        <p className="agent-photo-note">
          The photograph is illustrative and does not identify a specific Airfare Travel team member.
        </p>
      </div>
    </section>
  );
}
