'use client';

import { useState } from 'react';
import { useChat } from './ChatProvider';

const ROUTES = [
  { group: 'americas', top: 'UNITED STATES → MEXICO', n: '01', code: 'DFW → MEX', name: 'Dallas to Mexico City', from: 'Dallas (DFW)', to: 'Mexico City (MEX)' },
  { group: 'americas', top: 'UNITED STATES → HAWAII', n: '02', code: 'SEA → HNL', name: 'Seattle to Honolulu', from: 'Seattle (SEA)', to: 'Honolulu (HNL)' },
  { group: 'international', top: 'UNITED STATES → EUROPE', n: '03', code: 'ATL → FRA', name: 'Atlanta to Frankfurt', from: 'Atlanta (ATL)', to: 'Frankfurt (FRA)' },
  { group: 'international', top: 'UNITED STATES → EUROPE', n: '04', code: 'BOS → LIS', name: 'Boston to Lisbon', from: 'Boston (BOS)', to: 'Lisbon (LIS)' },
  { group: 'international', top: 'UNITED STATES → IRELAND', n: '05', code: 'IAD → DUB', name: 'Washington DC to Dublin', from: 'Washington DC (IAD)', to: 'Dublin (DUB)' },
  { group: 'americas', top: 'UNITED STATES → ALASKA', n: '06', code: 'DEN → ANC', name: 'Denver to Anchorage', from: 'Denver (DEN)', to: 'Anchorage (ANC)' },
];

const TABS = [
  { id: 'all', label: 'All routes' },
  { id: 'americas', label: 'Americas' },
  { id: 'international', label: 'International' },
];

export default function Routes() {
  const { openChat } = useChat();
  const [filter, setFilter] = useState('all');

  return (
    <section className="section wrap" id="routes">
      <div className="section-head">
        <div className="eyebrow">Route inspiration</div>
        <h2>Where are you heading next?</h2>
        <p>Illustrative routes to start a conversation. No live fares or availability are implied.</p>
      </div>
      <div className="tabs" role="tablist">
        {TABS.map((t) => (
          <button key={t.id} className={'tab' + (filter === t.id ? ' active' : '')} onClick={() => setFilter(t.id)}>
            {t.label}
          </button>
        ))}
      </div>
      <div className="routes" id="routeGrid">
        {ROUTES.map((r) => {
          const show = filter === 'all' || r.group === filter;
          return (
            <article className="route" data-group={r.group} key={r.n} style={show ? undefined : { display: 'none' }}>
              <div className="route-top"><span>{r.top}</span><span>{r.n}</span></div>
              <h3>{r.code}</h3>
              <p>{r.name}</p>
              <button
                className="btn outline"
                onClick={() =>
                  openChat('I would like help exploring a flight from ' + r.from + ' to ' + r.to + '.', 'Popular route selector')
                }
              >
                Select route
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
