const STEPS = [
  { no: '01', title: 'Choose a starting point', text: 'Tap a suggested question or open chat and type what is on your mind.' },
  { no: '02', title: 'Talk it through', text: 'Explain your question in your own words. A specialist can help clarify options and what may need checking.' },
  { no: '03', title: 'Decide in your own time', text: 'Review the information, ask follow-up questions, and choose whether to proceed. A chat does not commit you to a booking.' },
];

export default function ChatSteps() {
  return (
    <section className="section wrap" id="chat-how-it-works" aria-labelledby="chatHowTitle">
      <div className="section-head">
        <div className="eyebrow">What happens when you chat?</div>
        <h2 id="chatHowTitle">A simple conversation. No pressure.</h2>
        <p>You do not need to prepare a form or know every detail before getting in touch.</p>
      </div>
      <div className="chat-steps">
        {STEPS.map((s) => (
          <article className="chat-step" key={s.no}>
            <div className="step-no">{s.no}</div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
