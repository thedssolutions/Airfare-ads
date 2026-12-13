'use client';

import { useEffect, useState } from 'react';
import Logo from './Logo';
import { useChat } from './ChatProvider';
import { restoreSettings, setFont, toggleTheme } from '@/lib/settings';

const NAV = [
  { href: '#services', label: 'Services' },
  { href: '#how', label: 'How it works' },
  { href: '#timing', label: 'Fare timing' },
  { href: '#senior', label: 'Senior travel' },
  { href: '/miles-points', label: 'Miles & Points' },
  { href: '#faq', label: 'FAQ' },
];

export default function Header({ isSubpage = false }) {
  const { openChat } = useChat();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState(null);

  // Restore saved theme + font size.
  useEffect(() => {
    restoreSettings();
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    document.body.classList.add('nav-open');
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);

    return () => {
      document.body.classList.remove('nav-open');
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [menuOpen]);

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

  return (
    <header className="header">
      {menuOpen && (
        <button
          className="nav-backdrop"
          type="button"
          aria-label="Close navigation"
          onClick={() => setMenuOpen(false)}
        />
      )}
      <div className="wrap nav">
        <a className="brand" href={isSubpage ? '/' : '#home'} aria-label="Airfare Travel home">
          <Logo />
        </a>

        <nav className={'links' + (menuOpen ? ' show' : '')} id="mainNav" aria-label="Main navigation">
          <div className="nav-drawer-head">
            <a className="brand" href={isSubpage ? '/' : '#home'} aria-label="Airfare Travel home">
              <Logo />
            </a>
            <button
              className="nav-close"
              type="button"
              aria-label="Close navigation"
              onClick={() => setMenuOpen(false)}
            >
              ×
            </button>
          </div>
          <p className="nav-drawer-label">Explore Airfare Travel</p>
          {NAV.map((item) => (
            <a
              key={item.href}
              href={isSubpage && item.href.startsWith('#') ? `/${item.href}` : item.href}
              aria-current={item.href === '#' + activeId ? 'location' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <button
            className="btn nav-drawer-chat"
            onClick={() => {
              setMenuOpen(false);
              openChat('I would like to speak with a friendly travel specialist.', 'Mobile navigation chat button');
            }}
          >
            Chat with a specialist <span aria-hidden="true">→</span>
          </button>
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
