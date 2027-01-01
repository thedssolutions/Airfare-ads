'use client';

import { useEffect, useState } from 'react';
import Logo from './Logo';

export default function Footer() {
  const [year, setYear] = useState('');
  useEffect(() => setYear(String(new Date().getFullYear())), []);

  return (
    <footer className="footer">
      <div className="wrap footgrid">
        <div>
          <a className="brand" href="/">
            <Logo />
          </a>
          <p>Independent flight-booking assistance for travelers who value clarity, comfort, and personal support.</p>
          <p>Email: <a href="mailto:info@airfare-travel.com">info@airfare-travel.com</a></p>
          <p>Call: <a href="tel:+18884259967">📞 +1 888 425 9967</a></p>
        </div>
        <div>
          <div className="footlinks">
            <a href="/">Home</a>
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms & Conditions</a>
            <a href="/refund-policy">Refund & Cancellation Policy</a>
          </div>
          <p className="agency-disclosure">
            Airfare Travel is an independent travel agency and is not an airline, airline-owned company, or official airline
            customer-service department. We are not affiliated with, endorsed by, or sponsored by any airline. Airline
            schedules, fares, availability, ticket conditions, and refund decisions are subject to the relevant provider's
            policies.
          </p>
          <p>© <span id="year">{year}</span> Airfare Travel. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
