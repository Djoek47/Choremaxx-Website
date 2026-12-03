import type { Metadata } from 'next';

import { pageMeta } from '@/lib/seo';
import Link from 'next/link';

import { Moji, PlatformGlyph } from '@/components/Brand';
import FeatureGrid from '@/components/v3/FeatureGrid';
import PageHero from '@/components/v3/PageHero';
import Rise from '@/components/v3/Rise';

export const metadata: Metadata = pageMeta({
  title: 'Features: Chores, Rewards, Groceries & Poppins AI',
  description: 'Every part of ChoreMaxx on real screens: chores and XP, rankings, rewards, a grocery list sorted by aisle, Smart Trips, Poppins AI and shared-device profiles.',
  path: '/features',
});

const ROLES = [
  { moji: 'crown', role: 'Admins', tint: 'var(--tint-2)', can: [['broom', 'Assign'], ['gift', 'Reward'], ['poppins', 'Poppins'], ['numbers', 'Health']] },
  { moji: 'ball', role: 'Sidekicks', tint: 'var(--tint-3)', can: [['check', 'Complete'], ['sparkles', 'Earn XP'], ['gift', 'Request'], ['crown', 'Compete']] },
];

export default function Features() {
  return (
    <div style={{ background: 'var(--bg)', overflowX: 'clip' }}>
      <PageHero crumb={{ name: 'Features', path: '/features' }} kicker="Features" title="Tap any screen." sub="Every part of the app, explained by the app." mojis={['cart', 'crown', 'poppins', 'broom']} />

      <section className="container-page pb-20 sm:pb-28">
        <FeatureGrid />
      </section>

      <section className="section" style={{ background: 'var(--bgs)' }}>
        <div className="container-page">
          <Rise className="text-center mb-10"><h2>Two roles. No confusion.</h2></Rise>
          <div className="grid md:grid-cols-2 gap-5 max-w-4xl mx-auto">
            {ROLES.map((r, i) => (
              <Rise key={r.role} from={i ? 'right' : 'left'}>
                <div className="rounded-[30px] p-7 flex flex-col gap-5 h-full" style={{ background: r.tint, boxShadow: '0 6px 0 var(--bd)' }}>
                  <div className="flex items-center gap-3">
                    <span className="w-14 h-14 rounded-[18px] flex items-center justify-center floaty" style={{ background: 'var(--bg)' }}><Moji name={r.moji} size={34} /></span>
                    <h3 className="text-2xl font-extrabold" style={{ color: 'var(--tx)' }}>{r.role}</h3>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    {r.can.map(([m, t]) => (
                      <span key={t} className="flex items-center gap-2 rounded-[16px] px-3 py-2.5 text-sm font-extrabold" style={{ background: 'var(--bg)', color: 'var(--tx)' }}><Moji name={m} size={22} />{t}</span>
                    ))}
                  </div>
                </div>
              </Rise>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <Rise from="pop" className="container-page flex flex-col items-center text-center gap-6">
          <h2 className="text-balance">Try it with your family.</h2>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/download" className="btn-primary"><PlatformGlyph size={18} />Start 7 days free</Link>
            <Link href="/pricing" className="btn-ghost">Pricing</Link>
          </div>
        </Rise>
      </section>
    </div>
  );
}
