import './miles.css';
import ChatProvider from '@/components/ChatProvider';

const title = 'Miles & Points Travel Assistance | Airfare Travel';
const description =
  'Explore ways to use eligible airline miles, hotel points and reward balances for flights, stays, car rentals and complete trips, with patient senior-friendly assistance from Airfare Travel.';

export const metadata = { title, description, icons: { icon: '/icon.svg' } };

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#101a29',
  colorScheme: 'light',
};

const MILES_CHAT_CONFIG = {
  defaultTopic: 'I would like help understanding how to use my miles and points.',
  defaultSource: 'Airfare Travel Miles and Points page',
  emailSubject: 'Airfare Travel — Miles & Points assistance',
  emailFallbackTopic: 'understanding my rewards',
};

export default function MilesRootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@500;600&display=swap"
        />
      </head>
      <body>
        <ChatProvider config={MILES_CHAT_CONFIG}>{children}</ChatProvider>
      </body>
    </html>
  );
}
