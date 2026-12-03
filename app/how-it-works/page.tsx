import type { Metadata } from 'next';

import { pageMeta } from '@/lib/seo';
import dynamic from 'next/dynamic';
import Link from 'next/link';

import { Moji, PlatformGlyph } from '@/components/Brand';
import PageHero from '@/components/v3/PageHero';
import Rise from '@/components/v3/Rise';
import Steps from '@/components/v3/Steps';

const DeadlineDemo = dynamic(() => import('@/components/home/DeadlineDemo'));

export const metadata: Metadata = pageMeta({
  title: 'How ChoreMaxx Works: Assign, Complete, Earn',
  description: 'Four steps: bring the family in, pick from 150 chores, kids tap Complete for instant XP, then cash it in for rewards. See each step on real screens.',
  path: '/how-it-works',
});

const RULES: [string, string][] = [
  ['calendar', 'One deadline'],
  ['crescent', 'Late Credit'],
  ['medal', 'Streak Rescue'],
  ['sunrise', 'Recess'],
  ['book', 'House Rules'],
];

export default function HowItWorks() {
  return (
    <div style={{ background: 'var(--bg)', overflowX: 'clip' }}>
      <PageHero crumb={{ name: 'How it works', path: '/how-it-works' }} kicker="How it works" title="Four steps. Then it holds." mojis={['broom', 'sparkles', 'trophy', 'gift']}>
        <div className="flex flex-wrap justify-center gap-2">
          {['Invite', 'Assign', 'Complete', 'Reward'].map((t, i) => (
            <span key={t} className="pill" style={{ paddingRight: 16 }}>
              <span className="w-7 h-7 rounded-full flex items-center justify-center text-sm font-extrabold text-white" style={{ background: ['#D85A30', '#EF9F27', '#378ADD', '#7F77DD'][i] }}>{i + 1}</span>
              {t}
            </span>
          ))}
        </div>
      </PageHero>

      <section className="container-page pb-20 sm:pb-28">
        <Steps />
      </section>

      <section className="section" style={{ background: 'var(--bgs)' }}>
        <div className="container-page">
          <Rise className="max-w-2xl mb-8">
            <p className="eyebrow mb-3">Try it</p>
            <h2 className="text-balance">When does Liam finish the dishes?</h2>
          </Rise>
          <Rise from="pop"><DeadlineDemo /></Rise>
          <div className="flex flex-wrap gap-2 mt-8">
            {RULES.map(([m, t], i) => (
              <Rise key={t} from="pop" delay={i * 0.06}>
                <span className="pill"><span className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: 'var(--bg)' }}><Moji name={m} size={20} /></span>{t}</span>
              </Rise>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <Rise from="pop" className="container-page flex flex-col items-center text-center gap-6">
          <h2 className="text-balance">Ready when you are.</h2>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/download" className="btn-primary"><PlatformGlyph size={18} />Start 7 days free</Link>
            <Link href="/features" className="btn-ghost">All features</Link>
          </div>
        </Rise>
      </section>
    </div>
  );
}
