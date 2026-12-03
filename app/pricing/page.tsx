import type { Metadata } from 'next';

import PageHero from '@/components/v3/PageHero';
import PricingClient from '@/components/v3/PricingClient';

export const metadata: Metadata = {
  title: 'Pricing — ChoreMaxx',
  description: 'One price for the whole family. 7 days free, then $6.99/month or $49.99/year (40% off). Poppins included.',
  alternates: { canonical: 'https://www.choremaxx.app/pricing' },
};

export default function PricingPage() {
  return (
    <div style={{ background: 'var(--bg)', overflowX: 'clip' }}>
      <PageHero kicker="Pricing" title="One price. Everyone in the house." sub="7 days free. Cancel anytime." mojis={['crown', 'gift', 'gem', 'star']} />
      <PricingClient />
    </div>
  );
}
