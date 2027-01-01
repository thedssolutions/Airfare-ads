'use client';

import { useChat } from '../ChatProvider';

export default function MilesWays() {
  const { openChat } = useChat();

  return (
    <section className="section wrap" id="ways">
      <div className="section-head">
        <div className="eyebrow">
          Ways to use eligible rewards
        </div>
        <h2>
          More than a flight ticket.
        </h2>
        <p>
          Depending on the program, your balance may offer different ways to travel. We'll help you explore what's available for your plans.
        </p>
      </div>
      <div className="cards">
        <article className="card">
          <svg viewBox="0 0 32 32">
            <path d="m3 20 26-12-9 20-4-8-13 0Zm13 0 4-3"></path>
          </svg>
          <h3>
            Flights & award travel
          </h3>
          <p>
            Explore reward seats, mileage bookings, cabin options, and dates that may work for your journey.
          </p>
          <button className="chat-card-link" onClick={() => openChat('I would like to explore award flights using eligible airline miles.','Miles service — flights')} type="button">
            <strong>Call Now — +1 888 425 9967</strong> →
          </button>
        </article>
        <article className="card">
          <svg viewBox="0 0 32 32">
            <path d="M4 27V10l12-7 12 7v17M4 17h24M11 27v-7h10v7M11 12h.01M21 12h.01"></path>
          </svg>
          <h3>
            Hotels & comfortable stays
          </h3>
          <p>
            Look into eligible reward nights, hotel-point options, and stays close to the places you want to visit.
          </p>
          <button className="chat-card-link" onClick={() => openChat('I would like to understand whether my reward points can be used for hotels or stays.','Miles service — hotels and stays')} type="button">
            <strong>Call Now — +1 888 425 9967</strong> →
          </button>
        </article>
        <article className="card">
          <svg viewBox="0 0 32 32">
            <path d="m6 21-3-6 3-8h20l3 8-3 6M6 21v4m20-4v4M3 15h26M9 21h.01M23 21h.01"></path>
          </svg>
          <h3>
            Car rentals
          </h3>
          <p>
            Check whether your reward program offers eligible car-hire options or points-based payment choices.
          </p>
          <button className="chat-card-link" onClick={() => openChat('I would like to know whether my program offers car rental rewards.','Miles service — car rentals')} type="button">
            <strong>Call Now — +1 888 425 9967</strong> →
          </button>
        </article>
        <article className="card">
          <svg viewBox="0 0 32 32">
            <path d="M5 7h22v20H5zM10 12h12M10 17h12M10 22h7"></path>
          </svg>
          <h3>
            Trips & holiday packages
          </h3>
          <p>
            Explore eligible ways to combine parts of a holiday, where the relevant provider allows it.
          </p>
          <button className="chat-card-link" onClick={() => openChat('I would like to explore whether rewards can help with a holiday package or complete trip.','Miles service — packages')} type="button">
            <strong>Call Now — +1 888 425 9967</strong> →
          </button>
        </article>
        <article className="card">
          <svg viewBox="0 0 32 32">
            <circle cx="11" cy="11" r="6"></circle>
            <circle cx="22" cy="22" r="6"></circle>
            <path d="m15 15 3 3"></path>
          </svg>
          <h3>
            Combining reward options
          </h3>
          <p>
            Understand whether separate balances can be used together. Transfers and combinations depend on program rules.
          </p>
          <button className="chat-card-link" onClick={() => openChat('I would like to understand whether different reward balances can be combined or transferred.','Miles service — combining rewards')} type="button">
            <strong>Call Now — +1 888 425 9967</strong> →
          </button>
        </article>
        <article className="card">
          <svg viewBox="0 0 32 32">
            <path d="M16 3v26M3 16h26M6 6l20 20M26 6 6 26"></path>
          </svg>
          <h3>
            Family & shared travel
          </h3>
          <p>
            Discuss family trips and whether permitted household or family reward features may apply to your programs.
          </p>
          <button className="chat-card-link" onClick={() => openChat('I am planning family travel and would like to understand any permitted family reward options.','Miles service — family travel')} type="button">
            <strong>Call Now — +1 888 425 9967</strong> →
          </button>
        </article>
      </div>
    </section>
  );
}
