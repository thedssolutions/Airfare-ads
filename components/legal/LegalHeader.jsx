'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Logo from '../Logo';
import { restoreSettings, setFont, toggleTheme } from '@/lib/settings';

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/privacy', label: 'Privacy' },
  { href: '/terms', label: 'Terms' },
  { href: '/refund-policy', label: 'Refunds' },
];

export default function LegalHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    restoreSettings();
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <header className="header">
      <div className="wrap nav">
        <a className="brand" href="/" aria-label="Airfare Travel home">
          <Logo />
        </a>

        <nav className={'links' + (menuOpen ? ' show' : '')} id="mainNav" aria-label="Main navigation">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} aria-current={item.href === pathname ? 'page' : undefined}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="tools">
          <button className="tiny font" onClick={() => setFont(17)} aria-label="Default text size">A</button>
          <button className="tiny font" onClick={() => setFont(19)} aria-label="Larger text">A+</button>
          <button className="tiny font" onClick={() => setFont(21)} aria-label="Largest text">A++</button>
          <button className="tiny" onClick={toggleTheme} aria-label="Switch between warm ivory and cool daylight colour palettes">
            ☼
          </button>
          <a className="btn" href="/">Back to home</a>
          <button
            className="tiny menu"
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
