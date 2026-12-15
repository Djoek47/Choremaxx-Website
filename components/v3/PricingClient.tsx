'use client';

import { useState } from 'react';

import { AppStoreBadge, Moji } from '@/components/Brand';
import Rise from '@/components/v3/Rise';

const APP_STORE = 'https://apps.apple.com/app/id6796850110';

const INCLUDED: [string, string, string][] = [
  ['heartHome', 'Every family member', 'var(--tint-1)'],
  ['broom', '150 ready chores', 'var(--tint-2)'],
  ['fire', 'XP & streaks', 'var(--tint-1)'],
  ['crown', 'Crowns & rankings', 'var(--tint-2)'],
  ['gift', 'Rewards & allowance', 'var(--tint-4)'],
  ['cart', 'Groceries by aisle', 'var(--tint-5)'],
  ['car', 'Smart Trips', 'var(--tint-3)'],
  ['poppins', 'Poppins · 300 tokens/mo', 'var(--tint-4)'],
];

const PACKS = [
  { n: 200, price: '$1.99', fill: 12 },
  { n: 700, price: '$4.99', fill: 40 },
  { n: 2000, price: '$9.99', fill: 100 },
];

const FAQ = [
  ['How does the trial work?', '7 days free. Cancel in your Apple ID settings before it ends and you’re not charged.'],
  ['What are Poppins tokens?', 'Poppins runs on tokens. A typed request costs 1; a spoken back-and-forth costs more. Subscribers get 300 a month. During the trial, Poppins uses token packs.'],
  ['Does ChoreMaxx move money?', 'No. Allowance is a tracker — you approve it, you pay it your way.'],
  ['Android?', 'On the way. iPhone and iPad today.'],
];

function Faq({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-[22px] overflow-hidden" style={{ background: 'var(--bgs)', border: '1px solid var(--bd)', boxShadow: '0 4px 0 var(--bd)' }}>
      <button type="button" aria-expanded={open} onClick={() => setOpen((v) => !v)} className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left text-base font-extrabold" style={{ color: 'var(--tx)' }}>
        {q}
        <span className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-300" style={{ background: 'var(--pl)', color: 'var(--p-ink)', transform: open ? 'rotate(45deg)' : 'none' }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
        </span>
      </button>
      <div className="grid transition-[grid-template-rows] duration-300" style={{ gridTemplateRows: open ? '1fr' : '0fr' }}>
        <p className="overflow-hidden px-5 text-base leading-relaxed" style={{ color: 'var(--txm)', paddingBottom: open ? 18 : 0, transition: 'padding .3s' }}>{a}</p>
      </div>
    </div>
  );
}

export default function PricingClient() {
  const [yearly, setYearly] = useState(true);
  return (
    <div className="container-page pb-20 sm:pb-28 flex flex-col gap-16 sm:gap-24">
      {/* Plan */}
      <Rise from="pop" className="flex flex-col items-center gap-7">
        <div className="seg" role="group" aria-label="Billing period">
          <span aria-hidden className="seg-thumb" style={{ transform: `translateX(${yearly ? '100%' : '0'})` }} />
          <button type="button" aria-pressed={!yearly} onClick={() => setYearly(false)}>Monthly</button>
          <button type="button" aria-pressed={yearly} onClick={() => setYearly(true)}>Yearly</button>
        </div>

        <div className="relative w-full max-w-md rounded-[36px] p-8 sm:p-10 flex flex-col items-center text-center gap-4 inv-panel" style={{ background: 'var(--inv-bg)', boxShadow: '0 8px 0 var(--inv-panel-2), 0 50px 80px -40px color-mix(in srgb, var(--inv-bg) 70%, transparent)' }}>
          <span className="absolute -top-4 rounded-full px-4 py-1.5 text-sm font-extrabold text-white transition-all duration-300" style={{ background: 'var(--p-btn)', boxShadow: '0 3px 0 var(--p-d)', opacity: yearly ? 1 : 0, transform: yearly ? 'none' : 'translateY(8px) scale(.9)' }}>
            40% off
          </span>
          <span className="floaty"><Moji name={yearly ? 'crown' : 'seedling'} size={56} /></span>
          <div className="flex items-baseline gap-1">
            <span key={String(yearly)} className="price-num text-7xl font-extrabold" style={{ color: 'var(--inv-fg)', letterSpacing: '-0.06em' }}>{yearly ? '$49.99' : '$6.99'}</span>
            <span className="text-lg font-bold" style={{ color: 'var(--inv-muted)' }}>{yearly ? '/yr' : '/mo'}</span>
          </div>
          <p className="text-base font-bold" style={{ color: 'var(--inv-muted)' }}>{yearly ? 'That’s $4.17 a month.' : 'Switch to yearly anytime.'}</p>
          <span className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-extrabold" style={{ background: 'var(--inv-panel-2)', color: '#FAC775' }}>
            <Moji name="gift" size={18} /> 7 days free
          </span>
          <div className="mt-2"><AppStoreBadge href={APP_STORE} large /></div>
          <p className="text-xs" style={{ color: 'var(--inv-muted)' }}>Billed through Apple · plus tax · cancel anytime</p>
        </div>
      </Rise>

      {/* Included */}
      <div>
        <Rise className="text-center mb-8"><h2>Everything’s included.</h2></Rise>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {INCLUDED.map(([m, t, tint], i) => (
            <Rise key={t} from="pop" delay={i * 0.06}>
              <div className="h-full rounded-[26px] p-5 flex flex-col items-center text-center gap-3 transition-transform duration-300 hover:-translate-y-1.5" style={{ background: tint, boxShadow: '0 5px 0 var(--bd)' }}>
                <span className="wiggle"><Moji name={m} size={48} /></span>
                <span className="text-sm sm:text-base font-extrabold" style={{ color: 'var(--tx)', letterSpacing: '-0.01em' }}>{t}</span>
              </div>
            </Rise>
          ))}
        </div>
      </div>

      {/* Token packs */}
      <Rise className="rounded-[36px] p-7 sm:p-10 grid md:grid-cols-[auto_1fr] gap-8 items-center" style={{ background: 'linear-gradient(150deg, var(--tint-4), var(--grad-end))', border: '1px solid var(--bd)', boxShadow: '0 6px 0 var(--bd)' }}>
        <div className="flex flex-col gap-3">
          <span className="orb-big self-start" style={{ width: 72, height: 72 }}><Moji name="poppins" size={72} style={{ position: 'relative' }} /></span>
          <h2 className="text-balance" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)' }}>Need more Poppins?</h2>
          <p className="text-base font-semibold" style={{ color: 'var(--txm)' }}>Top up. Packs never expire.</p>
        </div>
        <div className="grid sm:grid-cols-3 gap-3">
          {PACKS.map((p, i) => (
            <Rise key={p.n} from="up" delay={0.1 + i * 0.1}>
              <div className="rounded-[22px] p-5 flex flex-col gap-3" style={{ background: 'var(--bgs)', border: '1px solid var(--bd)', boxShadow: '0 4px 0 var(--bd)' }}>
                <div className="flex items-baseline justify-between">
                  <span className="text-2xl font-extrabold" style={{ letterSpacing: '-0.03em' }}>{p.n.toLocaleString()}</span>
                  <span className="text-base font-extrabold" style={{ color: 'var(--p-ink)' }}>{p.price}</span>
                </div>
                <div className="h-2.5 rounded-full overflow-hidden" style={{ background: 'var(--track)' }}>
                  <div className="h-full rounded-full" style={{ width: `${p.fill}%`, background: 'linear-gradient(90deg, #B39DFF, #F06292)' }} />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--txm)' }}>tokens</span>
              </div>
            </Rise>
          ))}
        </div>
      </Rise>

      {/* FAQ */}
      <div className="max-w-2xl w-full mx-auto">
        <Rise className="text-center mb-8"><h2>Quick answers</h2></Rise>
        <div className="flex flex-col gap-3">
          {FAQ.map(([q, a], i) => (
            <Rise key={q} delay={i * 0.06}><Faq q={q} a={a} /></Rise>
          ))}
        </div>
      </div>
    </div>
  );
}
