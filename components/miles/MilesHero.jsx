'use client';

import { useChat } from '../ChatProvider';

export default function MilesHero() {
  const { openChat } = useChat();

  return (
    <section className="hero wrap">
      <div className="hero-grid">
        <div>
          <div className="eyebrow">
            Miles & points guidance for seniors and families
          </div>
          <h1>
            Your rewards. Your next journey.
            {' '}
            <em>
              At your pace.
            </em>
          </h1>
          <p className="lead">
            Have airline miles, hotel points, or card rewards saved up? Whether you are planning for yourself or helping a parent, we can talk through eligible options for flights, comfortable stays, car rentals, and trips — one step at a time.
          </p>
          <div className="actions">
            <button className="btn" onClick={() => openChat('I would like help exploring ways to use my miles and points for a trip.','Miles and Points hero')} style={{ fontWeight: 800, fontSize: '1.08rem' }}>
              📞 Call Now — <strong>+1 888 425 9967</strong>
              {' '}
              <span aria-hidden="true">
                →
              </span>
            </button>
            <button className="btn outline" onClick={() => document.getElementById('planner')?.scrollIntoView({ behavior: 'smooth' })}>
              Explore reward options
            </button>
          </div>
          <div className="reassure">
            <svg fill="none" height="20" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24" width="20">
              <path d="M12 3 20 6v5c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-3Z"></path>
              <path d="m8.5 12 2.2 2.2 4.8-5"></path>
            </svg>
            <span>
              Patient guidance. No pressure to redeem or book.
            </span>
          </div>
        </div>
        <div aria-label="Airplane wing above clouds in warm evening light" className="hero-photo" role="img">
          <div className="photo-caption">
            <strong>
              Make more of the rewards you've earned.
            </strong>
            <span>
              We'll help you understand the options, one step at a time.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
