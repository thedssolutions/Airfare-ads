'use client';

import { useEffect, useState } from 'react';
import Logo from '../Logo';

export default function MilesFooter() {
  const [year, setYear] = useState('');
  useEffect(() => setYear(String(new Date().getFullYear())), []);

  return (
    <footer className="footer">
      <div className="wrap footgrid">
        <div>
          <a className="brand" href="/">
            <Logo />
          </a>
          <p>Independent travel assistance for people who value clarity, comfort, and personal support.</p>
          <p>Email: <a href="mailto:info@airfare-travel.com">info@airfare-travel.com</a></p>
          <p>Call: <a href="tel:+18884259967">📞 +1 888 425 9967</a></p>
        </div>
        <div>
          <div className="footlinks">
            <a href="/">Main website</a>
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms &amp; Conditions</a>
            <a href="/refund-policy">Refund &amp; Cancellation Policy</a>
          </div>
          <p className="disclaimer">
            Airfare Travel is an independent travel agency and is not affiliated with, endorsed by, or sponsored by any
            airline, hotel, car-rental company, bank, credit-card issuer, or loyalty program. Reward program owners control
            earning, transfers, redemption rates, availability, taxes, fees, expiration, and other terms. Any travel or
            redemption assistance is subject to program rules and provider confirmation.
          </p>
          <p>© <span id="year">{year}</span> Airfare Travel. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
