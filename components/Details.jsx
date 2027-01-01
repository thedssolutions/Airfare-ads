'use client';

import { useChat } from './ChatProvider';

const ITEMS = [
  { no: '01', title: 'Understand the fare', text: 'Review important conditions, change rules, baggage details, and other costs before confirming.' },
  { no: '02', title: 'Consider the whole journey', text: 'Compare schedules, connections, arrival times, and the practical needs of the traveler.' },
  { no: '03', title: 'Keep your preferences in view', text: 'Discuss seating preferences, mobility requests, miles, and family participation where relevant.' },
];

export default function Details() {
  const { openChat } = useChat();
  return (
    <section className="section wrap detail-section" id="details">
      <div className="detail-layout">
        <div className="detail-intro">
          <div className="eyebrow">The details make the difference</div>
          <h2>More than a flight.<br /><em>A better-informed journey.</em></h2>
          <p className="muted">
            A good itinerary is about more than the departure time. We help you look at the details that matter before you decide.
          </p>
          <a
            className="textlink"
            href="#"
            onClick={(e) => {
              e.preventDefault();
              openChat('I would like to talk through my trip.');
            }}
          >
            <strong>Call Now — 📞 +1 888 425 9967</strong> <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="detail-list">
          {ITEMS.map((i) => (
            <article key={i.no}>
              <span className="detail-number">{i.no}</span>
              <div>
                <h3>{i.title}</h3>
                <p>{i.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
