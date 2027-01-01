'use client';

import { useChat } from '../ChatProvider';

export default function MilesSenior() {
  const { openChat } = useChat();

  return (
    <section className="section wrap" id="senior">
      <div className="senior-band">
        <div aria-label="Family enjoying time together while planning a trip" className="senior-photo" role="img"></div>
        <div>
          <div className="eyebrow">
            Designed around comfort and confidence
          </div>
          <h2>
            Your rewards. Your journey. Your pace.
          </h2>
          <p>
            Points programs can be confusing, especially when rules, expiration dates, transfers, and different booking options are involved. We'll explain the choices in plain language and welcome a family member into the conversation.
          </p>
          <ul className="list">
            <li>
              Patient, step-by-step explanations.
            </li>
            <li>
              Family members welcome in the discussion.
            </li>
            <li>
              Help understanding program rules before deciding.
            </li>
            <li>
              Large-print booking confirmations can be requested.
            </li>
            <li>
              No pressure to transfer points or make a booking during the first conversation.
            </li>
          </ul>
          <button className="btn" onClick={() => openChat('I would like patient help understanding my miles and points.')}>
            <strong>Call Now — +1 888 425 9967</strong>
            {' '}
            <span aria-hidden="true">
              →
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
