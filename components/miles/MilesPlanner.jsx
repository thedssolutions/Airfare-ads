'use client';

import { useState } from 'react';
import { useChat } from '../ChatProvider';

const DEFAULT_HINT =
  'Choose what you know, or leave both blank and ask us to guide you. Your selections will be included in the chat.';

export default function MilesPlanner() {
  const { openChat } = useChat();
  const [sel, setSel] = useState({ rewards: '', travel: '' });

  const pick = (kind, value) => setSel((s) => ({ ...s, [kind]: value }));

  const parts = [];
  if (sel.rewards) parts.push('Rewards: ' + sel.rewards);
  if (sel.travel) parts.push('Plan: ' + sel.travel);
  const hint = parts.length ? parts.join('  ·  ') : DEFAULT_HINT;

  const startPlannerChat = () => {
    const reward = sel.rewards || 'Not sure which rewards I have';
    const travel = sel.travel || 'I would like help exploring travel options';
    openChat(
      'I would like help using my rewards. Rewards: ' + reward + '. Travel plans: ' + travel + '. Please explain the options at my pace.',
      'Miles and Points reward planner'
    );
  };

  return (
    <section className="section wrap" id="planner">
      <div className="section-head">
        <div className="eyebrow">
          Let's make it easy to begin
        </div>
        <h2>
          What rewards do you have — and what would you like to plan?
        </h2>
        <p>
          Choose what you know, or skip this and start a chat. We can help you work it out one step at a time.
        </p>
      </div>
      <div className="chat-planner">
        <div className="planner-grid">
          <div className="planner-step">
            <div className="eyebrow">
              Step 1 · Your rewards
            </div>
            <h3>
              What have you collected?
            </h3>
            <div aria-label="Reward type" className="choice-list" role="group">
              <button aria-pressed={sel.rewards === "Airline miles"} className="choice" data-kind="rewards" data-value="Airline miles" onClick={() => pick("rewards", "Airline miles")}>
                <svg viewBox="0 0 24 24">
                  <path d="m3 14 18-9-7 16-3-6-8-1Z"></path>
                </svg>
                <span>
                  Airline miles
                </span>
              </button>
              <button aria-pressed={sel.rewards === "Hotel points"} className="choice" data-kind="rewards" data-value="Hotel points" onClick={() => pick("rewards", "Hotel points")}>
                <svg viewBox="0 0 24 24">
                  <path d="M3 20V6m0 9h18V9H7v6m14 5v-5M7 9V6h5v3"></path>
                </svg>
                <span>
                  Hotel points
                </span>
              </button>
              <button aria-pressed={sel.rewards === "Bank or credit-card rewards"} className="choice" data-kind="rewards" data-value="Bank or credit-card rewards" onClick={() => pick("rewards", "Bank or credit-card rewards")}>
                <svg viewBox="0 0 24 24">
                  <rect height="14" rx="2" width="18" x="3" y="5"></rect>
                  <path d="M3 10h18m-14 5h4"></path>
                </svg>
                <span>
                  Bank or card rewards
                </span>
              </button>
              <button aria-pressed={sel.rewards === "A mix of points and miles"} className="choice" data-kind="rewards" data-value="A mix of points and miles" onClick={() => pick("rewards", "A mix of points and miles")}>
                <svg viewBox="0 0 24 24">
                  <circle cx="8" cy="8" r="4"></circle>
                  <circle cx="16" cy="16" r="4"></circle>
                  <path d="m11 11 2 2"></path>
                </svg>
                <span>
                  A mix of rewards
                </span>
              </button>
              <button aria-pressed={sel.rewards === "Not sure which rewards I have"} className="choice" data-kind="rewards" data-value="Not sure which rewards I have" onClick={() => pick("rewards", "Not sure which rewards I have")}>
                <svg viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="9"></circle>
                  <path d="M9.5 9a2.6 2.6 0 1 1 4.4 1.9c-1.2 1-1.9 1.4-1.9 3.1M12 17.5h.01"></path>
                </svg>
                <span>
                  I'm not sure yet
                </span>
              </button>
            </div>
          </div>
          <div className="planner-step">
            <div className="eyebrow">
              Step 2 · Your plans
            </div>
            <h3>
              What would you like to arrange?
            </h3>
            <div aria-label="Travel type" className="choice-list" role="group">
              <button aria-pressed={sel.travel === "Flights"} className="choice" data-kind="travel" data-value="Flights" onClick={() => pick("travel", "Flights")}>
                <svg viewBox="0 0 24 24">
                  <path d="m2 16 20-9-7 15-3-6-10 0Zm10 0 3-2"></path>
                </svg>
                <span>
                  Flights
                </span>
              </button>
              <button aria-pressed={sel.travel === "Hotels or stays"} className="choice" data-kind="travel" data-value="Hotels or stays" onClick={() => pick("travel", "Hotels or stays")}>
                <svg viewBox="0 0 24 24">
                  <path d="M3 20V7m18 13V7M3 15h18M6 15v-4h5v4m2 0v-3h5v3"></path>
                </svg>
                <span>
                  Hotels & stays
                </span>
              </button>
              <button aria-pressed={sel.travel === "Car rental"} className="choice" data-kind="travel" data-value="Car rental" onClick={() => pick("travel", "Car rental")}>
                <svg viewBox="0 0 24 24">
                  <path d="m5 16-2-4 2-5h14l2 5-2 4M5 16v3m14-3v3M3 12h18M7 16h.01M17 16h.01"></path>
                </svg>
                <span>
                  Car rental
                </span>
              </button>
              <button aria-pressed={sel.travel === "A complete trip or package"} className="choice" data-kind="travel" data-value="A complete trip or package" onClick={() => pick("travel", "A complete trip or package")}>
                <svg viewBox="0 0 24 24">
                  <path d="M4 5h16v14H4zM8 9h8M8 13h5M8 17h3"></path>
                </svg>
                <span>
                  Complete trip / package
                </span>
              </button>
              <button aria-pressed={sel.travel === "A combination of travel arrangements"} className="choice" data-kind="travel" data-value="A combination of travel arrangements" onClick={() => pick("travel", "A combination of travel arrangements")}>
                <svg viewBox="0 0 24 24">
                  <path d="M4 5h7v6H4zM13 5h7v6h-7zM4 13h7v6H4zM13 13h7v6h-7z"></path>
                </svg>
                <span>
                  A little of everything
                </span>
              </button>
            </div>
          </div>
        </div>
        <div className="planner-bottom">
          <p aria-live="polite" id="plannerHint">
          {hint}
          </p>
          <button className="btn" id="plannerChat" onClick={startPlannerChat}>
            Continue in chat
            {' '}
            <span aria-hidden="true">
              →
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
