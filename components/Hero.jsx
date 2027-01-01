'use client';

import { useChat } from './ChatProvider';

export default function Hero() {
  const { openChat } = useChat();
  return (
    <section className="hero wrap">
      <div className="hero-grid">
        <div>
          <div className="eyebrow"><span className="eyebrow-rule"></span> Independent flight booking assistance</div>
          <h1>You don't have to<br />figure it all out <em>alone.</em></h1>
          <p className="lead">
            Whether you're planning your own trip or helping someone you love, a friendly travel specialist can help you
            compare flight options, understand ticket changes and refunds, and talk through the next step — at your pace.
          </p>
          <div className="actions">
            <button
              className="btn chat-primary"
              onClick={() => openChat('I would like a little help getting started.', 'Main hero')}
              style={{ fontWeight: 800, fontSize: '1.08rem' }}
            >
              <span aria-hidden="true">📞</span>{' '}
              <span>Call Now — <strong className="hero-call-number">+1 888 425 9967</strong></span>{' '}
              <span className="hero-call-arrow" aria-hidden="true">→</span>
            </button>
          </div>
          <div className="hero-chat-reassurance">
            <span className="reassurance-icon" aria-hidden="true">✓</span>
            <span>
              <strong>Start with just one question.</strong>
              <br />
              No need to have all your travel details ready. No pressure to book.
            </span>
          </div>
          <div className="hero-assurances">
            <span>✓ Take your time</span>
            <span>✓ Family members welcome</span>
            <span>✓ Clear costs before you decide</span>
          </div>
        </div>
        <div className="hero-photo" role="img" aria-label="Sunset view from a commercial aircraft cabin">
          <div className="photo-note">
            <span className="photo-kicker">HERE WHEN YOU NEED A HAND</span>
            <b>A calmer way<br />to plan your journey.</b>
            <span>Friendly guidance, one question at a time.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
