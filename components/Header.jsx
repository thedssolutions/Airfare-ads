'use client';

import { useEffect, useState } from 'react';
import Logo from './Logo';
import { useChat } from './ChatProvider';
import { restoreSettings } from '@/lib/settings';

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
            Call Now <span aria-hidden="true">→</span>
          </button>
        </nav>

        <button
          className="btn header-call-button"
          onClick={() => { window.location.href = 'tel:+18884259967'; }}
          aria-label="Call Airfare Travel now"
          title="+1 888 425 9967"
        >
          <svg aria-hidden="true" fill="none" height="19" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" width="19">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.69 2.78a2 2 0 0 1-.45 2.11L8.09 9.87a16 16 0 0 0 6 6l1.26-1.26a2 2 0 0 1 2.11-.45c.88.33 1.82.56 2.78.69A2 2 0 0 1 22 16.92Z"></path>
          </svg>
          <span>Call&nbsp;Now</span>
        </button>
      </div>
    </header>
  );
}
