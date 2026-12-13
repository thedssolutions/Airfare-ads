'use client';

import { useChat } from './ChatProvider';

const QUESTIONS = [
  { label: 'I need help finding a flight', topic: 'I need help finding a flight that suits my plans.', source: 'Suggested question — flight search' },
  { label: 'I need to change a ticket', topic: 'I have a question about changing or rebooking my ticket.', source: 'Suggested question — ticket change' },
  { label: 'I have a refund question', topic: 'I would like help understanding my cancellation or refund options.', source: 'Suggested question — refund' },
  { label: "I'm planning for a parent or family member", topic: 'I am helping a parent or family member plan a trip.', source: 'Suggested question — family travel' },
];

export default function SuggestedQuestions() {
  const { openChat } = useChat();
  return (
    <section className="wrap suggested-chat" id="suggested-questions" aria-labelledby="suggestedChatTitle">
      <div className="suggested-chat-head">
        <div>
          <div className="eyebrow">You can start anywhere</div>
          <h2 id="suggestedChatTitle">What would you like help with?</h2>
        </div>
        <p>Choose a question to open the chat with a helpful starting message. You can edit it before sending.</p>
      </div>
      <div className="suggested-grid">
        {QUESTIONS.map((q) => (
          <button key={q.label} className="suggested-question" onClick={() => openChat(q.topic, q.source)}>
            <span>{q.label}</span>
            <span className="q-arrow">→</span>
          </button>
        ))}
      </div>
    </section>
  );
}
