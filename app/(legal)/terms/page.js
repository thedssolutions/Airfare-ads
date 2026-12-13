import LegalPage from '@/components/legal/LegalPage';

export const metadata = {
  title: 'Terms & Conditions | Airfare Travel',
  description: 'The terms that apply when you use the Airfare Travel website and travel-assistance services.',
  alternates: { canonical: '/terms' },
};

export default function Page() {
  return <LegalPage pageKey="terms" />;
}
