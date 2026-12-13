const FAQS = [
  { q: 'How does Airfare Travel help with flights?', a: 'Our team can help you compare available flight options, understand fare conditions, and navigate supported booking questions before you decide how to proceed.' },
  { q: 'Can you compare flights across multiple airlines?', a: 'Airfare Travel can assist customers in comparing available flight options and understanding itinerary and fare conditions.' },
  { q: 'Do you charge service fees?', a: 'Agency service or processing fees may apply. Airlines may separately charge booking, change, or cancellation fees, and taxes or third-party charges may also apply. Applicable costs should be explained before you confirm.' },
  { q: 'Can you help change or cancel a ticket?', a: 'Assistance may be available with understanding ticket conditions and navigating the relevant airline or provider process. Outcomes and charges depend on the ticket rules and provider policies.' },
  { q: 'Can you help with refunds?', a: 'We can help explain refund eligibility and the applicable process. Refund decisions and timelines are governed by the airline or relevant provider and applicable rules.' },
  { q: 'Can a family member join the booking discussion?', a: 'Yes. Family members are welcome to participate in booking discussions.' },
  { q: 'Can I request large-print confirmations?', a: 'Large-print booking confirmations can be requested.' },
];

export default function Faq() {
  return (
    <section className="section wrap" id="faq">
      <div className="section-head">
        <div className="eyebrow">Good to know</div>
        <h2>Frequently asked questions</h2>
      </div>
      <div className="faq">
        {FAQS.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
