'use client';

import { useEffect, useState } from 'react';

export default function LegalToc({ sections }) {
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-20% 0px -70% 0px' }
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [sections]);

  const list = (
    <ol>
      {sections.map((s, i) => (
        <li key={s.id}>
          <a href={'#' + s.id} aria-current={active === s.id ? 'location' : undefined}>
            <span>{String(i + 1).padStart(2, '0')}</span>
            {s.title}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <details className="legal-toc-m">
        <summary>On this page</summary>
        {list}
      </details>
      <nav className="legal-toc" aria-label="On this page">
        <div className="eyebrow">On this page</div>
        {list}
      </nav>
    </>
  );
}
