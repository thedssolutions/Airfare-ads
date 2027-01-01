'use client';

import { useEffect, useState } from 'react';
import Logo from '../Logo';
import { useChat } from '../ChatProvider';
import { restoreSettings } from '@/lib/settings';

const NAV = [
  { href: '#ways', label: 'Use your rewards' },
  { href: '#how', label: 'How it works' },
  { href: '#senior', label: 'Senior support' },
  { href: '#safety', label: 'Stay safe' },
  { href: '#faq', label: 'Questions' },
];

export default function MilesHeader() {
  const { openChat } = useChat();
  const [menuOpen, setMenuOpen] = useState(false);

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

  return (
    <header className="header">
      {menuOpen && (
        <button
          aria-label="Close navigation"
          className="nav-backdrop"
          onClick={() => setMenuOpen(false)}
          type="button"
        />
      )}
      <div className="wrap nav">
        {/* Same logo as the main website */}
        <a aria-label="Airfare Travel home" className="brand" href="/">
          <Logo />
        </a>
        <nav className={'links' + (menuOpen ? ' show' : '')} id="mainNav" aria-label="Miles and Points navigation">
          <div className="nav-drawer-head">
            <a aria-label="Airfare Travel home" className="brand" href="/">
              <Logo />
            </a>
            <button
              aria-label="Close navigation"
              className="nav-close"
              onClick={() => setMenuOpen(false)}
              type="button"
            >
              ×
            </button>
          </div>
          <p className="nav-drawer-label">Explore your rewards</p>
          {NAV.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
          <button
            className="btn nav-drawer-chat"
            onClick={() => {
              setMenuOpen(false);
              openChat('I would like help using my miles or points.', 'Miles navigation chat button');
            }}
          >
            Call Now <span aria-hidden="true">→</span>
          </button>
        </nav>
        <button
          className="btn header-call-button"
          onClick={() => openChat('', 'Mobile miles header call button')}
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
