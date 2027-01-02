import '../(home)/globals.css';
import './legal.css';
import './refund-assistance.css';
import ChatProvider from '@/components/ChatProvider';
import ChatLaunch from '@/components/ChatLaunch';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import MobileBar from '@/components/MobileBar';

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#10263B',
  colorScheme: 'light',
};

export const metadata = {
  metadataBase: new URL('https://www.airfare-travel.com'),
  icons: { icon: '/icon.svg' },
};

export default function LegalRootLayout({ children }) {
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
      <body className="legal-body-root">
        <ChatProvider>
          <Header isSubpage />
          {children}
          <Footer />
          <ChatLaunch />
          <MobileBar />
        </ChatProvider>
      </body>
    </html>
  );
}
