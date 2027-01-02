import RefundAssistance from '@/components/RefundAssistance';

export const metadata = {
  title: 'Refund & Cancellation Policy | Airfare Travel',
  description: 'Get patient help understanding flight changes, cancellations, refund eligibility and airline ticket rules.',
  alternates: { canonical: '/refund-policy' },
};

export default function Page() {
  return <RefundAssistance />;
}
