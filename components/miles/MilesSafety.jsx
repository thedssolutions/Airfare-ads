export default function MilesSafety() {
  return (
    <section className="section wrap" id="safety">
      <div className="section-head">
        <div className="eyebrow">
          Your account security matters
        </div>
        <h2>
          Keep your rewards safe.
        </h2>
        <p>
          A helpful conversation should never require you to hand over control of your loyalty account.
        </p>
      </div>
      <div className="safety">
        <div className="shield">
          <svg fill="none" height="25" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24" width="25">
            <path d="M12 3 20 6v5c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-3Z"></path>
            <path d="m8.5 12 2.2 2.2 4.8-5"></path>
          </svg>
        </div>
        <div>
          <h3>
            Never share your password or one-time code.
          </h3>
          <p>
            Airfare Travel does not need your loyalty-program password, bank password, payment-card PIN, or one-time passcode on a call. Do not share account credentials or full payment details. Any redemption or transfer must follow the relevant provider's official process and your explicit approval.
          </p>
        </div>
      </div>
      <div className="chat-trust-grid" style={{ marginTop: "22px" }}>
        <article className="chat-trust-item">
          <div className="trust-symbol">
            ⌑
          </div>
          <h3>
            No passwords or codes
          </h3>
          <p>
            Never share loyalty or bank passwords, PINs, or one-time passcodes on a call.
          </p>
        </article>
        <article className="chat-trust-item">
          <div className="trust-symbol">
            ◇
          </div>
          <h3>
            Keep control of redemption
          </h3>
          <p>
            Review provider rules and complete secure account steps directly with the program. Approve transfers or redemptions only when you are ready.
          </p>
        </article>
        <article className="chat-trust-item">
          <div className="trust-symbol">
            ♡
          </div>
          <h3>
            Take your time
          </h3>
          <p>
            Ask questions, involve a family member, and review points, taxes, fees, and restrictions before deciding.
          </p>
        </article>
      </div>
    </section>
  );
}
