'use client';

export default function OfflineSupport() {
  return (
    <section className="section wrap" id="offline-support" aria-labelledby="offlineTitle">
      <div className="offline-support">
        <div>
          <div className="chat-status-line">
            <strong>Call our travel team</strong>
          </div>
          <h2 id="offlineTitle">Not online right now? You can still reach us.</h2>
          <p>Call directly on <strong>+1 888 425 9967</strong>, or email us and include a convenient way for us to reply.</p>
        </div>
        <a className="btn outline" href="tel:+18884259967">
          <strong>Call Now — 📞 +1 888 425 9967</strong> <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
