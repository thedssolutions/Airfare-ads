'use client';

import { useState } from 'react';
import { useChat } from './ChatProvider';

function timingMessage(trip, w) {
  let msg = 'Compare suitable itineraries and review the fare rules before deciding.';
  if (w === 'soon') msg = 'With departure approaching, compare currently available options promptly and check change and cancellation conditions.';
  if (w === 'mid') msg = 'You have some planning time. Compare nearby dates, departure times, and total trip costs rather than focusing only on the headline fare.';
  if (w === 'months') msg = 'This can be a useful window to research schedules and compare fare conditions. Check again as your plans become firm.';
  if (w === 'far') msg = 'Use this time to research routes, flexibility, and likely travel periods. Schedules and fares may change before departure.';
  if (trip === 'peak') msg += ' For holiday or peak periods, flexibility and earlier planning can be particularly useful.';
  if (trip === 'international') msg += ' For international trips, also review baggage, transit, visa, and ticket-change requirements.';
  return msg;
}

const DEFAULT_NOTE =
  'For travel in the next two weeks, compare available options promptly and check change conditions before choosing.';

export default function TimingAdvisor() {
  const { openChat } = useChat();
  const [trip, setTrip] = useState('domestic');
  const [win, setWin] = useState('soon');
  const [changed, setChanged] = useState(false);

  const update = (nextTrip, nextWin) => {
    setTrip(nextTrip);
    setWin(nextWin);
    setChanged(true);
  };

  return (
    <section className="section wrap" id="timing">
      <div className="section-head">
        <div className="eyebrow">Plan with perspective</div>
        <h2>Is now a good time to book?</h2>
        <p>A simple planning guide—not a prediction of live airfare prices.</p>
      </div>
      <div className="surface">
        <div className="controls">
          <div className="field">
            <label htmlFor="trip">Trip type</label>
            <select id="trip" value={trip} onChange={(e) => update(e.target.value, win)}>
              <option value="domestic">Within the US</option>
              <option value="international">International</option>
              <option value="peak">Holiday or peak travel</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="window">Departure window</label>
            <select id="window" value={win} onChange={(e) => update(trip, e.target.value)}>
              <option value="soon">Under 2 weeks</option>
              <option value="mid">2–8 weeks</option>
              <option value="months">2–4 months</option>
              <option value="far">More than 4 months</option>
            </select>
          </div>
        </div>
        <div className="result" id="timingResult" aria-live="polite">
          <b>Planning note</b>
          <div>{changed ? timingMessage(trip, win) : DEFAULT_NOTE}</div>
        </div>
        <button className="btn" onClick={() => openChat('I would like help checking my exact travel dates.', 'Fare timing advisor')}>
          <strong>Call Now — +1 888 425 9967</strong>
        </button>
        <p className="notice">
          General travel-planning guidance only. Airfares change frequently; actual availability and pricing depend on your
          route, dates, airline, and booking conditions.
        </p>
      </div>
    </section>
  );
}
