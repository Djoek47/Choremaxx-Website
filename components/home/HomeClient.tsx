'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

import { AppStoreBadge, Moji, PlatformGlyph } from '@/components/Brand';
import JsonLd from '@/components/seo/JsonLd';
import Rise from '@/components/v3/Rise';
import { Screen } from '@/components/v3/Screen';
import Tour from '@/components/v3/Tour';
import type { ScreenKey } from '@/lib/screens';
import { COMMON_FAQ, DEFINITION, faqLd } from '@/lib/seo';
import { LANDINGS } from '@/lib/landing';

const TOAST = [
  { moji: 'sparkles', text: 'Liam · +40 XP', side: 'l' },
  { moji: 'bread', text: 'Bread · in the cart', side: 'r' },
  { moji: 'fire', text: '13-day streak', side: 'l' },
  { moji: 'crown', text: 'Emma takes the Crown', side: 'r' },
  { moji: 'gift', text: 'Movie night · requested', side: 'l' },
  { moji: 'poppins', text: 'Poppins · reminder set', side: 'r' },
] as const;

const PILLS: [string, string][] = [
  ['broom', '150 ready-made chores'], ['sparkles', 'Instant XP'], ['fire', 'Streaks'], ['crown', 'The Week’s Crown'],
  ['gift', 'Real rewards'], ['gem', 'Allowance tracker'], ['cart', 'Groceries by aisle'], ['car', 'Smart Trips'],
  ['poppins', 'Poppins'], ['home', 'Shared devices'], ['book', 'Homework tab'], ['sunrise', 'Recess mode'],
];

const TOUR: ScreenKey[] = ['tasks', 'rewards', 'rankings', 'groceries', 'shopping', 'trips', 'poppins', 'health', 'inbox'];

const POINTS = [
  { moji: 'sparkles', label: 'Instant XP', back: 'They tap Complete. Points land.', tint: 'var(--tint-2)' },
  { moji: 'fire', label: 'Streaks', back: 'Daily tasks build a streak.', tint: 'var(--tint-1)' },
  { moji: 'crescent', label: 'Late Credit', back: 'Late but before midnight? Less XP, streak kept.', tint: 'var(--tint-4)' },
  { moji: 'medal', label: 'Streak Rescue', back: 'Buy back a missed day with XP.', tint: 'var(--tint-3)' },
  { moji: 'sunrise', label: 'Recess', back: 'Away? Freeze every streak.', tint: 'var(--tint-5)' },
];

function Toasts() {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setInterval(() => setN((x) => x + 1), 2200);
    return () => window.clearInterval(t);
  }, []);
  const a = TOAST[n % TOAST.length];
  const b = TOAST[(n + 3) % TOAST.length];
  return (
    <>
      <div key={`a${n}`} className="toast toast-in" style={{ left: '-2%', top: '18%' }}>
        <span className="w-9 h-9 rounded-[12px] flex items-center justify-center" style={{ background: 'var(--pl)' }}><Moji name={a.moji} size={22} /></span>
        {a.text}
      </div>
      <div key={`b${n}`} className="toast toast-in toast-b" style={{ right: '-2%', bottom: '16%', animationDelay: '1.1s' }}>
        <span className="w-9 h-9 rounded-[12px] flex items-center justify-center" style={{ background: 'var(--tint-5)' }}><Moji name={b.moji} size={22} /></span>
        {b.text}
      </div>
    </>
  );
}

function Flip({ moji, label, back, tint, delay }: (typeof POINTS)[number] & { delay: number }) {
  const [on, setOn] = useState(false);
  return (
    <Rise delay={delay} from="pop">
      <div className="flip" data-on={on} onClick={() => setOn((v) => !v)} role="button" tabIndex={0} aria-label={`${label}: ${back}`} onKeyDown={(e) => e.key === 'Enter' && setOn((v) => !v)}>
        <div className="flip-in">
          <div className="flip-face" style={{ background: tint, boxShadow: '0 5px 0 var(--bd)' }}>
            <span className="floaty" style={{ animationDelay: `${delay * 2}s` }}><Moji name={moji} size={64} /></span>
            <span className="text-lg font-extrabold" style={{ letterSpacing: '-0.02em', color: 'var(--tx)' }}>{label}</span>
          </div>
          <div className="flip-face flip-back" style={{ background: 'var(--inv-bg)' }}>
            <Moji name={moji} size={34} />
            <span className="text-base font-bold leading-snug" style={{ color: 'var(--inv-fg)' }}>{back}</span>
          </div>
        </div>
      </div>
    </Rise>
  );
}

export default function HomeClient() {
  const [yearly, setYearly] = useState(true);

  return (
    <div className="home-shell overflow-x-clip" style={{ background: 'var(--bg)', color: 'var(--tx)' }}>
      {/* ── HERO ───────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="absolute inset-0 paper-dots" style={{ maskImage: 'radial-gradient(ellipse at 70% 40%, #000 0%, transparent 70%)', WebkitMaskImage: 'radial-gradient(ellipse at 70% 40%, #000 0%, transparent 70%)' }} />
        <div aria-hidden className="blob blob-purple" style={{ width: 560, height: 560, top: -180, right: -80, opacity: 0.6 }} />
        <div aria-hidden className="blob blob-blue" style={{ width: 400, height: 400, bottom: -120, left: -140, opacity: 0.45 }} />

        <div className="container-page relative z-10 pt-10 sm:pt-16 pb-10 lg:pb-20">
          <div className="grid lg:grid-cols-[1fr_1.1fr] items-center gap-6 lg:gap-4">
            <div className="flex flex-col gap-6 max-w-xl">
              <div className="chip self-start hero-in" style={{ animationDelay: '.05s' }}>
                <Moji name="heartHome" size={18} />
                Family chore app
              </div>
              <h1 className="text-balance hero-in" style={{ animationDelay: '.12s' }}>
                Your house. Your{' '}
                <span className="whitespace-nowrap"><span className="relative inline-block" style={{ color: 'var(--p)' }}>
                  rules
                  <svg aria-hidden className="absolute left-0 -bottom-2 w-full" height="14" viewBox="0 0 200 14" preserveAspectRatio="none">
                    <path className="draw" d="M3 9 C 50 2, 120 2, 197 8" stroke="var(--sec)" strokeWidth="6" fill="none" strokeLinecap="round" />
                  </svg>
                </span>.</span>{' '}
                Actually followed.
              </h1>
              <p className="text-lg sm:text-xl hero-in" style={{ color: 'var(--txs)', maxWidth: 440, animationDelay: '.2s' }}>
                Chores, rewards and groceries. One app the whole family uses.
              </p>
              <div className="flex flex-wrap items-center gap-3 hero-in" style={{ animationDelay: '.28s' }}>
                <Link href="/download" className="btn-primary" style={{ padding: '1rem 1.6rem' }}>
                  <PlatformGlyph size={18} />
                  Start 7 days free
                </Link>
                <Link href="#tour" className="btn-ghost" style={{ padding: '1rem 1.4rem' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M8 5v14l11-7z" /></svg>
                  See it work
                </Link>
              </div>
            </div>

            <div className="relative hero-in" style={{ animationDelay: '.3s' }}>
              <div aria-hidden className="absolute rounded-full left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ width: 'min(520px, 92vw)', height: 'min(520px, 92vw)', background: 'radial-gradient(circle, color-mix(in srgb, var(--sec) 50%, transparent), transparent 70%)' }} />
              <div className="fan">
                <div className="fan-i fan-i-0"><div className="bob" style={{ animationDelay: '-2s' }}><Screen k="tasks" width="clamp(150px, 22vw, 230px)" list={TOUR} /></div></div>
                <div className="fan-i fan-i-1"><div className="bob"><Screen k="home" width="clamp(180px, 26vw, 270px)" priority list={['home', ...TOUR]} /></div></div>
                <div className="fan-i fan-i-2"><div className="bob" style={{ animationDelay: '-4s' }}><Screen k="rewards" width="clamp(150px, 22vw, 230px)" list={TOUR} /></div></div>
              </div>
              <Toasts />
            </div>
          </div>
        </div>
      </section>

      {/* ── MARQUEE ────────────────────────────────────────── */}
      <section aria-label="What’s inside" className="py-6 sm:py-8" style={{ borderTop: '1px solid var(--bd)', borderBottom: '1px solid var(--bd)' }}>
        <div className="v3-marquee">
          <div className="v3-marquee-track">
            {[...PILLS, ...PILLS].map(([m, t], k) => (
              <span key={k} className="pill" aria-hidden={k >= PILLS.length}>
                <span className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: 'var(--bg)' }}><Moji name={m} size={20} /></span>
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── TOUR ───────────────────────────────────────────── */}
      <section id="tour" className="section scroll-mt-20">
        <div className="container-page">
          <Rise className="max-w-2xl mb-10">
            <p className="eyebrow mb-3">Take the tour</p>
            <h2 className="text-balance">Tap a dot. The app explains itself.</h2>
          </Rise>
          <Tour keys={TOUR} />
        </div>
      </section>

      {/* ── POINTS ─────────────────────────────────────────── */}
      <section className="section" style={{ background: 'var(--bgs)' }}>
        <div className="container-page">
          <Rise className="max-w-2xl mb-10">
            <p className="eyebrow mb-3">Points that mean something</p>
            <h2 className="text-balance">Fair, fast, and hard to argue with.</h2>
          </Rise>
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            {POINTS.map((p, i) => <Flip key={p.label} {...p} delay={i * 0.08} />)}
          </div>
          <p className="text-sm mt-5 font-semibold" style={{ color: 'var(--txm)' }}>Tap a card to flip it.</p>
        </div>
      </section>

      {/* ── POPPINS ────────────────────────────────────────── */}
      <section id="poppins" className="section inv-panel relative overflow-hidden" style={{ background: 'var(--inv-bg)' }}>
        <div aria-hidden className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,.06) 1.4px, transparent 1.5px)', backgroundSize: '26px 26px' }} />
        <div className="container-page relative grid lg:grid-cols-2 gap-12 items-center">
          <Rise from="left" className="flex flex-col gap-6">
            <span className="orb-big self-start" style={{ width: 96, height: 96 }}>
              <Moji name="poppins" size={96} style={{ position: 'relative' }} />
            </span>
            <h2 className="text-balance" style={{ color: 'var(--inv-fg)' }}>Say it. Poppins does it.</h2>
            <div className="flex flex-col gap-2.5">
              {['“Give Noah the yard on Saturday.”', '“Remind everyone at 7:30.”', '“Add milk and eggs.”'].map((q, i) => (
                <Rise key={q} delay={0.15 + i * 0.12} from="left">
                  <span className="inline-block rounded-[18px] rounded-bl-[6px] px-4 py-2.5 text-base font-bold" style={{ background: 'var(--inv-panel)', color: 'var(--inv-fg)', border: '1px solid var(--inv-panel-2)' }}>{q}</span>
                </Rise>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {[['mic', 'Talk or type'], ['heartHome', 'Grown-ups only'], ['gem', '300 tokens a month']].map(([m, t]) => (
                <span key={t} className="inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-extrabold" style={{ background: 'var(--inv-panel-2)', color: 'var(--inv-fg)' }}><Moji name={m} size={18} />{t}</span>
              ))}
            </div>
          </Rise>
          <Rise from="right" className="flex justify-center">
            <Screen k="poppins" width="min(300px, 74vw)" spots />
          </Rise>
        </div>
      </section>

      {/* ── PRICING TEASER ─────────────────────────────────── */}
      <section className="section">
        <div className="container-page">
          <Rise from="pop" className="relative overflow-hidden rounded-[36px] p-8 sm:p-12 grid md:grid-cols-[1fr_auto] gap-8 items-center" style={{ background: 'linear-gradient(150deg, var(--pl), var(--grad-end))', border: '1px solid var(--bd)', boxShadow: '0 6px 0 var(--bd)' }}>
            <div aria-hidden className="absolute inset-0 paper-dots opacity-60" />
            <div className="relative flex flex-col gap-5">
              <p className="eyebrow">Pricing</p>
              <h2 className="text-balance">One price. Everyone in the house.</h2>
              <div className="seg self-start" role="group" aria-label="Billing period">
                <span aria-hidden className="seg-thumb" style={{ transform: `translateX(${yearly ? '100%' : '0'})` }} />
                <button type="button" aria-pressed={!yearly} onClick={() => setYearly(false)}>Monthly</button>
                <button type="button" aria-pressed={yearly} onClick={() => setYearly(true)}>Yearly</button>
              </div>
            </div>
            <div className="relative flex flex-col items-start md:items-end gap-3">
              <div className="flex items-baseline gap-1">
                <span key={String(yearly)} className="price-num text-6xl sm:text-7xl font-extrabold" style={{ letterSpacing: '-0.05em' }}>{yearly ? '$49.99' : '$6.99'}</span>
                <span className="text-lg font-bold" style={{ color: 'var(--txm)' }}>{yearly ? '/yr' : '/mo'}</span>
              </div>
              <span className="rounded-full px-3 py-1 text-sm font-extrabold text-white" style={{ background: yearly ? 'var(--p)' : 'var(--txm)', transition: 'background .3s' }}>{yearly ? '40% off · $4.17/mo' : '7 days free'}</span>
              <Link href="/pricing" className="btn-primary mt-2">See what’s included</Link>
            </div>
          </Rise>
        </div>
      </section>

      {/* ── ANSWERS (crawlable definition + FAQ) ──────────── */}
      <section id="faq" className="section" style={{ background: 'var(--bgs)' }}>
        <JsonLd data={faqLd(COMMON_FAQ)} />
        <div className="container-page max-w-3xl">
          <Rise className="text-center mb-8">
            <p className="eyebrow mb-3">What is ChoreMaxx?</p>
            <p className="text-lg sm:text-xl font-semibold leading-relaxed text-pretty" style={{ color: 'var(--txs)' }}>{DEFINITION}</p>
          </Rise>
          <div className="flex flex-col gap-3">
            {COMMON_FAQ.slice(1).map((f, i) => (
              <Rise key={f.q} delay={i * 0.05}>
                <details className="group rounded-[22px] px-5 py-4" style={{ background: 'var(--bg)', border: '1px solid var(--bd)', boxShadow: '0 4px 0 var(--bd)' }}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4" style={{ color: 'var(--tx)' }}>
                    <h3 className="text-base font-extrabold" style={{ color: 'var(--tx)' }}>{f.q}</h3>
                    <span className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-open:rotate-45" style={{ background: 'var(--pl)', color: 'var(--p)' }} aria-hidden>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                    </span>
                  </summary>
                  <p className="mt-3 text-base leading-relaxed" style={{ color: 'var(--txm)' }}>{f.a}</p>
                </details>
              </Rise>
            ))}
          </div>
          <nav aria-label="Guides" className="flex flex-wrap justify-center gap-2 mt-10">
            {LANDINGS.map((l) => (
              <Link key={l.slug} href={`/${l.slug}`} className="pill">{l.crumb}</Link>
            ))}
          </nav>
        </div>
      </section>

      {/* ── CLOSE ──────────────────────────────────────────── */}
      <section className="relative overflow-hidden py-20 sm:py-28" style={{ background: 'var(--p)' }}>
        <div aria-hidden className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,.14) 1.4px, transparent 1.5px)', backgroundSize: '24px 24px' }} />
        {([['broom', '8%', '18%', -14, 64], ['basket', '86%', '14%', 10, 70], ['star', '14%', '72%', 8, 52], ['trophy', '80%', '70%', -8, 66], ['gift', '66%', '84%', -6, 48]] as const).map(([m, x, y, r, s]) => (
          <span key={m} aria-hidden className="absolute hidden md:block floaty" style={{ left: x, top: y, ['--r' as string]: `${r}deg`, animationDelay: `${r / 10}s` }}>
            <Moji name={m} size={s} />
          </span>
        ))}
        <Rise from="pop" className="container-page relative z-10 flex flex-col items-center text-center gap-7">
          <h2 className="text-balance text-5xl md:text-6xl" style={{ maxWidth: 680, color: '#fff' }}>Everyone knows what&rsquo;s theirs.</h2>
          <AppStoreBadge href="https://apps.apple.com/app/id6796850110" large />
          <span className="inline-flex items-center gap-2 text-sm font-bold" style={{ color: 'color-mix(in srgb, #fff 85%, var(--pl))' }}>
            <Moji name="seedling" size={18} /> Android is on the way
          </span>
        </Rise>
      </section>
    </div>
  );
}
