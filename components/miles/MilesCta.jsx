'use client';

import { useChat } from '../ChatProvider';

export default function MilesCta() {
  const { openChat } = useChat();

  return (
    <section className="wrap">
      <div className="cta">
        <div>
          <div className="eyebrow">
            A friendly first step
          </div>
          <h2>
            Let's see where your rewards could take you.
          </h2>
          <p>
            Tell us what points you have. We'll help you understand the possibilities — at your pace.
          </p>
        </div>
        <button className="btn" onClick={() => openChat('I would like to explore using my rewards for a trip.','Final Miles and Points invitation')}>
          <strong>Call Now — 📞 +1 888 425 9967</strong>
          {' '}
          <span aria-hidden="true">
            →
          </span>
        </button>
      </div>
    </section>
  );
}
