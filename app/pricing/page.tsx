import type { Metadata } from 'next';

import { pageMeta } from '@/lib/seo';

import PageHero from '@/components/v3/PageHero';
import PricingClient from '@/components/v3/PricingClient';

export const metadata: Metadata = pageMeta({
  title: 'Pricing: 7 Days Free, then $6.99/mo or $49.99/yr',
  description: 'One price covers the whole family. 7 days free, then $6.99 a month or $49.99 a year (40% off). Poppins AI included, with optional token packs.',
  path: '/pricing',
});

export default function PricingPage() {
  return (
    <div style={{ background: 'var(--bg)', overflowX: 'clip' }}>
      <PageHero crumb={{ name: 'Pricing', path: '/pricing' }} kicker="Pricing" title="One price. Everyone in the house." sub="7 days free. Cancel anytime." mojis={['crown', 'gift', 'gem', 'star']} />
      <PricingClient />
    </div>
  );
}
