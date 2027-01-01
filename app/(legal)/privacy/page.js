import LegalPage from '@/components/legal/LegalPage';

export const metadata = {
  title: 'Privacy Policy | Airfare Travel',
  description: 'How Airfare Travel collects, uses and protects your personal information, and the choices you have.',
  alternates: { canonical: '/privacy' },
};

export default function Page() {
  return <LegalPage pageKey="privacy" />;
}
