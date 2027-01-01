const ITEMS = [
  { symbol: '♙', title: 'Your accounts stay yours', text: 'Never share account passwords, one-time passcodes, PINs, or full payment-card details on a call. Use official provider channels for secure account actions.' },
  { symbol: '◇', title: 'Understand costs first', text: 'Agency service fees may apply. Airline charges, taxes, fare differences, and third-party fees can also apply. Ask for applicable costs before confirming.' },
  { symbol: '♡', title: 'Family is welcome', text: 'A family member can join the discussion. You can ask questions, take your time, and decide later whether you want to proceed.' },
];

export default function ChatTrust() {
  return (
    <section className="section wrap" id="chat-trust-safety" aria-labelledby="trustSafetyTitle">
      <div className="section-head">
        <div className="eyebrow">Your comfort and privacy matter</div>
        <h2 id="trustSafetyTitle">Feel comfortable asking. Stay in control.</h2>
        <p>Good assistance should make things clearer — and keep important decisions in your hands.</p>
      </div>
      <div className="chat-trust-grid">
        {ITEMS.map((i) => (
          <article className="chat-trust-item" key={i.title}>
            <div className="trust-symbol">{i.symbol}</div>
            <h3>{i.title}</h3>
            <p>{i.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
