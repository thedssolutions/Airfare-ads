'use client';

import { useChat } from './ChatProvider';

export default function OfflineSupport() {
  const { presence } = useChat();
  const dotClass =
    'chat-status-dot' + (presence ? (presence.online ? ' online' : ' offline') : '');

  return (
    <section className="section wrap" id="offline-support" aria-labelledby="offlineTitle">
      <div className="offline-support">
        <div>
          <div className="chat-status-line">
            <span className={dotClass} data-chat-status-dot></span>
            <strong data-chat-status-title>{presence ? presence.title : 'Checking chat availability'}</strong>
          </div>
          <h2 id="offlineTitle">Not online right now? You can still reach us.</h2>
          <p data-chat-status-copy>
            {presence
              ? presence.copy
              : 'When the team is away, the chat widget may offer an offline message form if that feature is enabled. You can also email your question directly and include a convenient way for us to reply.'}
          </p>
        </div>
        <a className="btn outline" href="mailto:info@airfare-travel.com?subject=Travel%20assistance%20question">
          Email our team <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
