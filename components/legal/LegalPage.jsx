import { LEGAL_EMAIL, LEGAL_PAGES, LEGAL_UPDATED } from '@/lib/legal';

export default function LegalPage({ pageKey }) {
  const page = LEGAL_PAGES[pageKey];

  return (
    <main id="top" className="legal">
      <section className="legal-hero">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span aria-hidden="true">/</span>
            <span>{page.nav}</span>
          </nav>
          <div className="eyebrow"><span className="eyebrow-rule" />{page.eyebrow}</div>
          <h1>{page.title}</h1>
          <p className="legal-intro">{page.intro}</p>
          <div className="legal-meta">
            <span>Last updated: {LEGAL_UPDATED}</span>
            {page.highlights.map((h) => (
              <span key={h} className="tick">{h}</span>
            ))}
          </div>
        </div>
      </section>

      <div className="wrap legal-layout">
        <article className="legal-body">
          {page.sections.map((s, i) => (
            <section key={s.id} id={s.id} className="legal-section">
              <h2>
                <span className="legal-num">{String(i + 1).padStart(2, '0')}</span>
                {s.title}
              </h2>
              {s.body.map((b, j) =>
                typeof b === 'string' ? (
                  <p key={j}>{b}</p>
                ) : (
                  <ul key={j}>
                    {b.list.map((li) => (
                      <li key={li}>{li}</li>
                    ))}
                  </ul>
                )
              )}
            </section>
          ))}

          <section className="legal-contact" id="contact">
            <div>
              <div className="eyebrow">Questions?</div>
              <h2>We are happy to help.</h2>
              <p>
                Write to us at <a href={'mailto:' + LEGAL_EMAIL}>{LEGAL_EMAIL}</a> and include a convenient way for us to
                reply. A real person will respond.
              </p>
            </div>
            <a className="btn" href={'mailto:' + LEGAL_EMAIL}>Email us</a>
          </section>

        </article>
      </div>
    </main>
  );
}
