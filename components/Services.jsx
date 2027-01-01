'use client';

import { useChat } from './ChatProvider';

const SERVICES = [
  { icon: '✈', title: 'Flight booking', text: 'Explore domestic and international flights, compare fares, and review suitable itineraries.', cta: 'Call Now — Flight options →', topic: 'I would like help comparing flight options.', source: 'Flight booking service card' },
  { icon: '↔', title: 'Changes & rebooking', text: 'Understand ticket change rules, alternatives, fare differences, and charges.', cta: 'Call Now — Ticket changes →', topic: 'I need help understanding a ticket change or rebooking.', source: 'Ticket changes service card' },
  { icon: '▣', title: 'Refund guidance', text: 'Get help understanding refund eligibility, cancellation rules, and the applicable process.', cta: 'Call Now — Refund guidance →', topic: 'I have a question about cancellation or refund rules.', source: 'Refund guidance service card' },
  { icon: '◷', title: 'Fare watch & flexible dates', text: 'Explore nearby dates and get assistance monitoring selected routes.', cta: 'Call Now — Flexible dates →', topic: 'I would like help comparing flexible travel dates.', source: 'Fare timing service card' },
  { icon: '☆', title: 'Miles & reward points', text: 'Explore award-flight opportunities using eligible airline miles and reward programs.', cta: 'Call Now — Reward travel →', topic: 'I would like help understanding how to use airline miles or reward points.', source: 'Miles and points service card' },
  { icon: '♧', title: 'Senior & family travel', text: 'Patient booking assistance, large-print confirmations on request, and family participation.', cta: 'Call Now — Senior travel →', topic: 'I am planning travel for myself or an older family member and would appreciate patient guidance.', source: 'Senior and family travel service card' },
];

export default function Services() {
  const { openChat } = useChat();
  return (
    <section className="section wrap" id="services">
      <div className="section-head">
        <div className="eyebrow">Our services</div>
        <h2>How we can help you travel better</h2>
        <p>Practical flight assistance, explained clearly and at your pace.</p>
      </div>
      <div className="cards">
        {SERVICES.map((s) => (
          <article className="card" key={s.title}>
            <div className="icon">{s.icon}</div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <a
              className="textlink"
              href="#"
              onClick={(e) => {
                e.preventDefault();
                openChat(s.topic, s.source);
              }}
            >
              {s.cta}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
