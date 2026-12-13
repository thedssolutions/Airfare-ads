'use client';

import { useChat } from '../ChatProvider';

export default function MilesSuggested() {
  const { openChat } = useChat();

  return (
    <section aria-labelledby="milesSuggestedTitle" className="wrap suggested-chat" id="suggested-questions">
      <div className="suggested-chat-head">
        <div>
          <div className="eyebrow">
            Start with a simple question
          </div>
          <h2 id="milesSuggestedTitle">
            What would you like to use your rewards for?
          </h2>
        </div>
        <p>
          Select a starting question. Your selection will be added to the chat for you to review.
        </p>
      </div>
      <div className="suggested-grid">
        <button className="suggested-question" onClick={() => openChat('I have airline miles and would like to explore flight options.','Suggested rewards question — flights')}>
          <span>
            I have airline miles for flights
          </span>
          <span className="q-arrow">
            →
          </span>
        </button>
        <button className="suggested-question" onClick={() => openChat('Can you help me understand whether my points can be used for hotels or stays?','Suggested rewards question — stays')}>
          <span>
            Can I use points for hotels?
          </span>
          <span className="q-arrow">
            →
          </span>
        </button>
        <button className="suggested-question" onClick={() => openChat('I would like to know whether my rewards can help with a car rental.','Suggested rewards question — car rental')}>
          <span>
            What about car rentals?
          </span>
          <span className="q-arrow">
            →
          </span>
        </button>
        <button className="suggested-question" onClick={() => openChat('I am planning a trip for myself or an older family member and would like help with rewards.','Suggested rewards question — family trip')}>
          <span>
            I'm planning a family trip
          </span>
          <span className="q-arrow">
            →
          </span>
        </button>
      </div>
    </section>
  );
}
