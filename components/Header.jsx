'use client';

import { useEffect, useState } from 'react';
import Logo from './Logo';
import { useChat } from './ChatProvider';

const NAV = [
  { href: '#services', label: 'Services' },
  { href: '#how', label: 'How it works' },
  { href: '#timing', label: 'Fare timing' },
  { href: '#senior', label: 'Senior travel' },
  { href: 'airfare_travel_miles_points_v5_warm_palette.html', label: 'Miles & Points' },
  { href: '#faq', label: 'FAQ' },
];

function setFont(n) {
  document.documentElement.style.setProperty('--base', n + 'px');
  try { localStorage.setItem('airfare-font', String(n)); } catch (e) {}
}

export default function Header() {
  const { openChat } = useChat();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState(null);

  // Restore saved theme + font size.
  useEffect(() => {
    try {
      if (localStorage.getItem('airfare-theme') === 'day') document.body.classList.add('day');
      const storedFont = localStorage.getItem('airfare-font');
      if (storedFont) setFont(Number(storedFont));
    } catch (e) {}
  }, []);

  // Highlight the nav link of the section currently in view.
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const sections = [...document.querySelectorAll('main section[id]')];
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }),
      { rootMargin: '-25% 0px -65% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    document.body.classList.toggle('day');
    try {
      localStorage.setItem('airfare-theme', document.body.classList.contains('day') ? 'day' : 'dark');
    } catch (e) {}
  };

  return (
    <header className="header">
      <div className="wrap nav">
        <a className="brand" href="#home" aria-label="Airfare Travel home">
          <Logo />
        </a>

        <nav className={'links' + (menuOpen ? ' show' : '')} id="mainNav" aria-label="Main navigation">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={item.href === '#' + activeId ? 'location' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="tools">
          <button className="tiny font" onClick={() => setFont(17)} aria-label="Default text size">A</button>
          <button className="tiny font" onClick={() => setFont(19)} aria-label="Larger text">A+</button>
          <button className="tiny font" onClick={() => setFont(21)} aria-label="Largest text">A++</button>
          <button
            className="tiny"
            onClick={toggleTheme}
            aria-label="Switch between warm ivory and cool daylight colour palettes"
          >
            ☼
          </button>
          <button
            className="btn"
            onClick={() => openChat('I would like to speak with a friendly travel specialist.', 'Header chat button')}
          >
            Talk to a person
          </button>
          <button
            className="tiny menu"
            id="menuToggle"
            aria-expanded={menuOpen}
            aria-controls="mainNav"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            onClick={() => setMenuOpen((o) => !o)}
          >
            ☰
          </button>
        </div>
      </div>
    </header>
  );
}
