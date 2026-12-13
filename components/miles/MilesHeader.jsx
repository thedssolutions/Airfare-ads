'use client';

import { useEffect, useState } from 'react';
import Logo from '../Logo';
import { useChat } from '../ChatProvider';
import { restoreSettings, setFont, toggleTheme } from '@/lib/settings';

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
            Chat about my rewards <span aria-hidden="true">→</span>
          </button>
        </nav>
        <div className="tools">
          <button aria-label="Default text size" className="tiny font-size" onClick={() => setFont(17)}>A</button>
          <button aria-label="Larger text" className="tiny font-size" onClick={() => setFont(19)}>A+</button>
          <button aria-label="Largest text" className="tiny font-size" onClick={() => setFont(21)}>A++</button>
          <button
            aria-label="Switch between warm ivory and cool daylight colour palettes"
            className="tiny"
            onClick={toggleTheme}
          >
            ☼
          </button>
          <button
            className="btn"
            onClick={() => openChat('I would like help using my miles or points.', 'Floating rewards chat button')}
          >
            Talk about my rewards
          </button>
          <button
            aria-expanded={menuOpen}
            aria-controls="mainNav"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            className="tiny menu"
            id="menuToggle"
            onClick={() => setMenuOpen((o) => !o)}
          >
            ☰
          </button>
        </div>
      </div>
    </header>
  );
}
