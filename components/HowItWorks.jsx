const STEPS = [
  { kicker: '01 — Share your journey', title: 'Tell us where you want to go', text: 'Share your departure city, destination, dates, and traveler preferences.' },
  { kicker: '02 — Review your options', title: 'Understand the choices', text: 'A specialist can help compare available flights, fare conditions, and applicable costs.' },
  { kicker: '03 — Choose with confidence', title: "Proceed when you're ready", text: 'You decide whether to proceed. A booking is confirmed only after the provider confirms it.' },
];

export default function HowItWorks() {
  return (
    <section className="section wrap" id="how">
      <div className="section-head">
        <div className="eyebrow">A simple process</div>
        <h2>Three steps. Personal support.</h2>
        <p>You're in control of every booking decision.</p>
      </div>
      <div className="cards">
        {STEPS.map((s) => (
          <article className="card" key={s.kicker}>
            <div className="eyebrow">{s.kicker}</div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
