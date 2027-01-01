'use client';

import { useChat } from './ChatProvider';

export default function Senior() {
  const { openChat } = useChat();
  return (
    <section className="section wrap" id="senior">
      <div className="senior">
        <div>
          <div className="eyebrow">Senior & family travel</div>
          <h2 style={{ font: "500 39px 'Playfair Display',serif", margin: '10px 0' }}>Travel planning at your own pace.</h2>
          <p className="muted">
            Travel planning should feel comfortable at every age. Our team can help you understand flight options at your own
            pace, while keeping family members involved when you need them.
          </p>
          <ul className="ticks">
            <li>Patient, step-by-step booking assistance.</li>
            <li>Large-print booking confirmations on request.</li>
            <li>Family members welcome in booking discussions.</li>
            <li>Assistance checking available senior fares.</li>
            <li>Discuss preferred seating and mobility requirements.</li>
          </ul>
          <p className="notice">Airline-provided seating and mobility arrangements are subject to airline confirmation.</p>
          <button
            className="btn senior-chat-button"
            onClick={() => openChat('I am looking for senior or family travel assistance.')}
          >
            <span aria-hidden="true">📞</span>{' '}
            <strong>Call Now — +1 888 425 9967</strong>{' '}
            <span aria-hidden="true">→</span>
          </button>
          <p className="senior-chat-note">
            You can simply ask a question. You do not need to have all your travel details ready.
          </p>
        </div>
        <div className="senior-img" role="img" aria-label="Older travelers enjoying a journey with family"></div>
      </div>
    </section>
  );
}
