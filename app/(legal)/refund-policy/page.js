import LegalPage from '@/components/legal/LegalPage';

export const metadata = {
  title: 'Refund & Cancellation Policy | Airfare Travel',
  description: 'How refunds, changes and cancellations work for bookings arranged with Airfare Travel.',
  alternates: { canonical: '/refund-policy' },
};

export default function Page() {
  return <LegalPage pageKey="refund" />;
}
