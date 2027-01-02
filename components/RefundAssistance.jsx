export default function RefundAssistance() {
  return (
    <main className="refund-assistance">
      <section className="refund-hero">
        <div className="wrap refund-hero-grid">
          <div className="refund-hero-copy">
            <div className="eyebrow">Patient help with airline ticket changes</div>
            <h1>Flight changes, cancellations &amp; <em>refund assistance.</em></h1>
            <p className="refund-lead">
              Plans change. A date no longer works. A flight gets cancelled. Or a name on a ticket needs attention.
              Talk with Airfare Travel about the next steps and the airline rules that may apply.
            </p>
            <p className="refund-note">You do not need to know all the details before calling. Start with one question and take your time.</p>
            <div className="refund-actions">
              <a className="refund-primary" href="tel:+18884259967">Call for change or refund help</a>
              <a className="refund-secondary" href="#refund-process">See how the process works</a>
            </div>
            <p className="refund-phone">Call Airfare Travel: <a href="tel:+18884259967">+1 888 425 9967</a></p>
          </div>
          <div className="refund-hero-photo">
            <img src="/images/img_1.webp" alt="Traveler planning a flight" />
            <div className="refund-photo-caption">
              <strong>A calmer way to handle travel changes</strong>
              <span>Clear explanations, one step at a time.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="refund-trust">
        <div className="wrap refund-trust-grid">
          {[
            ['Take your time', 'We explain the next step in plain language.'],
            ['Understand costs first', 'Ask about airline fees, fare differences and agency fees.'],
            ['Family is welcome', 'A family member can join the discussion.'],
            ['No pressure to proceed', 'You decide after reviewing your options.'],
          ].map(([title, copy]) => (
            <article key={title}>
              <span className="refund-check">✓</span>
              <div><strong>{title}</strong><p>{copy}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="refund-section" id="changes">
        <div className="wrap">
          <div className="refund-section-head">
            <div className="eyebrow">Change your plans</div>
            <h2>Flight date change assistance</h2>
            <p>We can help you understand the options available under your ticket&apos;s rules.</p>
          </div>
          <div className="refund-card-grid">
            {[
              ['Help changing a flight date', 'Ask what may be possible when your travel date no longer works. Airline fare rules, deadlines and seat availability determine the options.', 'Call about a date change'],
              ['Airline ticket change help', 'Understand possible airline change fees, fare differences and any agency service fee before you approve a change.', 'Call about ticket changes'],
              ['Rebook flight date', 'Talk through available alternatives and the steps required to request a new date. A change is not final until the airline confirms it.', 'Call about rebooking'],
            ].map(([title, copy, cta]) => (
              <article className="refund-card" key={title}>
                <span className="refund-card-icon" aria-hidden="true">↗</span>
                <h3>{title}</h3>
                <p>{copy}</p>
                <a href="tel:+18884259967">{cta} →</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="refund-section refund-section-soft" id="cancellations">
        <div className="wrap">
          <div className="refund-section-head">
            <div className="eyebrow">When you can no longer travel</div>
            <h2>Flight cancellation assistance</h2>
            <p>Understand the fare conditions and timing before you make a cancellation request.</p>
          </div>
          <div className="refund-card-grid">
            {[
              ['Help cancelling an airline ticket', 'Review the cancellation process, possible charges and any deadlines that apply to your ticket.', 'Call about cancelling'],
              ['Cancel a flight reservation', 'Understand the information needed to locate the reservation and the available cancellation options.', 'Call about my reservation'],
              ['Cancellation guidance', 'Learn how refundable, partly refundable and non-refundable fares may be treated under airline rules.', 'Get cancellation guidance'],
            ].map(([title, copy, cta]) => (
              <article className="refund-card" key={title}>
                <span className="refund-card-icon" aria-hidden="true">×</span>
                <h3>{title}</h3>
                <p>{copy}</p>
                <a href="tel:+18884259967">{cta} →</a>
              </article>
            ))}
          </div>
          <div className="refund-call-band">
            <div><span className="eyebrow">Need cancellation help?</span><h2>Talk through the timing and ticket conditions</h2></div>
            <a href="tel:+18884259967">Call +1 888 425 9967</a>
          </div>
        </div>
      </section>

      <section className="refund-section" id="refund-process">
        <div className="wrap">
          <div className="refund-section-head">
            <div className="eyebrow">Understand what may be returned</div>
            <h2>Airline ticket refund assistance</h2>
            <p>We can help explain refund eligibility and the process controlled by the airline or supplier.</p>
          </div>
          <div className="refund-card-grid">
            {[
              ['Refund eligibility help', 'Review the ticket type, cancellation reason and applicable fare conditions that may affect eligibility.', 'Ask about eligibility'],
              ['Help getting a flight refund', 'Understand how a refund request is submitted and how the airline communicates its decision.', 'Call about a refund'],
              ['Travel credit assistance', 'Ask whether a travel credit or voucher may be available, and check its expiry and restrictions.', 'Ask about travel credit'],
            ].map(([title, copy, cta]) => (
              <article className="refund-card" key={title}>
                <span className="refund-card-icon" aria-hidden="true">↩</span>
                <h3>{title}</h3>
                <p>{copy}</p>
                <a href="tel:+18884259967">{cta} →</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="refund-section" id="refund-steps">
        <div className="wrap">
          <div className="refund-section-head">
            <div className="eyebrow">A simple, patient process</div>
            <h2>What happens when you call?</h2>
          </div>
          <div className="refund-steps">
            {[
              ['01', 'Tell us what changed', 'Explain your date change, cancellation, refund question or ticket name issue in your own words.'],
              ['02', 'Understand the options', 'Review the ticket conditions, possible fees and next steps with a specialist.'],
              ['03', 'Decide at your pace', 'Proceed only after reviewing the information. No change is made without your approval.'],
            ].map(([number, title, copy]) => (
              <article key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="refund-faq" id="refund-faq">
        <div className="wrap refund-faq-inner">
          <div className="refund-section-head">
            <div className="eyebrow">Important to know</div>
            <h2>Before you request a change or refund</h2>
          </div>
          <div className="refund-details">
            {[
              ['Can every airline ticket be changed?', 'No. Options depend on the airline, ticket type, fare conditions, route, timing and seat availability. Some changes may involve a fee and fare difference.'],
              ['Does Airfare Travel decide whether a refund is approved?', 'No. The airline or relevant supplier decides refund eligibility and the amount under its rules. We can help explain the process and assist with a request.'],
              ['Are agency fees separate from airline fees?', 'They can be. Agency service or processing fees may apply. Airlines may separately charge change or cancellation fees, fare differences, taxes or other charges.'],
              ['How long does an airline refund take?', 'Processing time depends on the airline or supplier and the original payment provider. It can take several weeks in some cases. We cannot promise a specific approval or processing date.'],
            ].map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
