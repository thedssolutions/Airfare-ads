import '../(home)/globals.css';
import './legal.css';
import LegalHeader from '@/components/legal/LegalHeader';
import Footer from '@/components/Footer';
import ReadingProgress from '@/components/ReadingProgress';
import BackToTop from '@/components/BackToTop';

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
        <ReadingProgress />
        <LegalHeader />
        {children}
        <Footer />
        <BackToTop threshold={500} />
      </body>
    </html>
  );
}
