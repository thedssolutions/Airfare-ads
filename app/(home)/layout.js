import './globals.css';
import ChatProvider from '@/components/ChatProvider';

const title = 'Airfare Travel | Friendly Flight Booking Assistance';
const description =
  'Independent flight-booking assistance for seniors and families. Compare flight options, understand ticket changes and refunds, and get patient, no-pressure travel guidance from Airfare Travel.';

export const metadata = {
  title,
  description,
  icons: { icon: '/icon.svg' },
  openGraph: {
    title,
    description,
    type: 'website',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#10263B',
  colorScheme: 'light',
};

export default function RootLayout({ children }) {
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
        <ChatProvider>{children}</ChatProvider>
      </body>
    </html>
  );
}
