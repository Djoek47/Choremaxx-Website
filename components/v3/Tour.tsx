'use client';

import { useEffect, useState } from 'react';

import { Moji } from '@/components/Brand';
import { Hotspots, Lightbox } from '@/components/v3/Screen';
import { useSeen } from '@/components/v3/Rise';
import { SCREENS, type ScreenKey } from '@/lib/screens';

const STEP_MS = 6000;

export default function Tour({ keys }: { keys: ScreenKey[] }) {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const [spot, setSpot] = useState<number | null>(null);
  const [open, setOpen] = useState(false);
  const [ref, seen] = useSeen<HTMLDivElement>(0.25);
  const info = SCREENS[keys[i]];

  useEffect(() => {
    if (!auto || !seen) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setTimeout(() => {
      setSpot(null);
      setI((n) => (n + 1) % keys.length);
    }, STEP_MS);
    return () => window.clearTimeout(t);
  }, [auto, seen, i, keys.length]);

  /* While a screen is up, walk its hotspots so the labels explain it on their own. */
  useEffect(() => {
    if (!auto || !seen) return;
    let k = 0;
    const n = info.spots.length;
    const t = window.setInterval(() => {
      setSpot(k < n ? k : null);
      k += 1;
    }, STEP_MS / (n + 1));
    return () => window.clearInterval(t);
  }, [auto, seen, i, info.spots.length]);

  const pick = (k: number) => {
    setAuto(false);
    setSpot(null);
    setI(k);
  };

  return (
    <div ref={ref} className="grid lg:grid-cols-[minmax(0,360px)_1fr] gap-6 lg:gap-10 items-center">
      {/* Phones: chip strip */}
      <div className="lg:hidden min-w-0">
      <div className="tour-strip" role="tablist" aria-label="App tour">
        {keys.map((k, n) => (
          <button key={k} type="button" role="tab" aria-selected={n === i} className="tour-chip" onClick={() => pick(n)}>
            <Moji name={SCREENS[k].moji} size={22} />
            {SCREENS[k].title}
          </button>
        ))}
      </div>
      </div>

      {/* Desktop: tab list */}
      <div className="hidden lg:flex flex-col gap-1.5" role="tablist" aria-label="App tour">
        {keys.map((k, n) => {
          const s = SCREENS[k];
          const on = n === i;
          return (
            <button key={k} type="button" role="tab" aria-selected={on} className="tour-tab" onClick={() => pick(n)}>
              <span className="w-11 h-11 rounded-[14px] flex items-center justify-center flex-shrink-0 wiggle" style={{ background: s.tint }}>
                <Moji name={s.moji} size={26} />
              </span>
              <span className="min-w-0">
                <span className="block text-base font-extrabold" style={{ letterSpacing: '-0.02em' }}>{s.title}</span>
                {on && <span className="block text-sm mt-0.5 hero-in" style={{ color: 'var(--txm)', animationDuration: '.4s' }}>{s.line}</span>}
              </span>
              {on && auto && seen && <span key={`bar-${i}`} className="tour-bar tour-bar-run" style={{ animationDuration: `${STEP_MS}ms` }} />}
            </button>
          );
        })}
      </div>

      <div className="tour-stage" style={{ background: `linear-gradient(160deg, ${info.tint}, var(--grad-end))` }}>
        <div aria-hidden className="absolute inset-0 paper-dots opacity-60" />
        <span aria-hidden className="absolute floaty hidden sm:block" style={{ left: '8%', top: '12%', ['--r' as string]: '-12deg' }}><Moji name={info.moji} size={56} /></span>
        <span aria-hidden className="absolute floaty hidden sm:block" style={{ right: '9%', bottom: '14%', animationDelay: '1.2s', ['--r' as string]: '10deg' }}><Moji name="sparkles" size={44} /></span>
        <div key={info.key} className="tour-swap relative flex flex-col items-center gap-4">
          <div
            className="scr relative cursor-zoom-in"
            style={{ width: 'min(290px, 72vw)', aspectRatio: `${info.ratio}` }}
            onClick={() => setOpen(true)}
            role="button"
            tabIndex={0}
            aria-label={`Open: ${info.title}`}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setOpen(true))}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={info.src} alt={info.alt} className="absolute inset-0 w-full h-full object-cover" draggable={false} />
            <span aria-hidden className="scr-glare" />
            <Hotspots info={info} active={spot} onPick={(n) => { setAuto(false); setSpot(n); }} />
          </div>
          <p className="lg:hidden text-center text-base font-bold" style={{ color: 'var(--txs)' }}>{info.line}</p>
        </div>
      </div>
      {open && <Lightbox start={info.key} list={keys} onClose={() => setOpen(false)} />}
    </div>
  );
}
