'use client';

import { useState } from 'react';

import { Moji } from '@/components/Brand';
import Rise from '@/components/v3/Rise';
import { Lightbox } from '@/components/v3/Screen';
import { SCREENS, type ScreenKey } from '@/lib/screens';

const GROUPS: { id: string; label: string; moji: string; keys: ScreenKey[] }[] = [
  { id: 'all', label: 'All', moji: 'star', keys: ['home', 'tasks', 'rankings', 'rewards', 'groceries', 'shopping', 'trips', 'poppins', 'health', 'inbox'] },
  { id: 'chores', label: 'Chores', moji: 'broom', keys: ['home', 'tasks', 'health', 'inbox'] },
  { id: 'wins', label: 'Rewards', moji: 'trophy', keys: ['rankings', 'rewards'] },
  { id: 'food', label: 'Groceries', moji: 'cart', keys: ['groceries', 'shopping', 'trips'] },
  { id: 'ai', label: 'Poppins', moji: 'poppins', keys: ['poppins'] },
];

export default function FeatureGrid() {
  const [g, setG] = useState('all');
  const [open, setOpen] = useState<ScreenKey | null>(null);
  const keys = GROUPS.find((x) => x.id === g)!.keys;

  return (
    <>
      <div className="flex flex-wrap justify-center gap-2 mb-10" role="tablist" aria-label="Filter">
        {GROUPS.map((x) => (
          <button key={x.id} type="button" role="tab" aria-selected={g === x.id} className="tour-chip" onClick={() => setG(x.id)}>
            <Moji name={x.moji} size={22} />
            {x.label}
          </button>
        ))}
      </div>

      <div className="bento" key={g}>
        {keys.map((k, i) => {
          const s = SCREENS[k];
          return (
            <Rise key={k} from="pop" delay={i * 0.05}>
              <div
                className="bento-card h-full"
                style={{ background: `linear-gradient(165deg, ${s.tint}, var(--grad-end))` }}
                onClick={() => setOpen(k)}
                role="button"
                tabIndex={0}
                aria-label={`Open: ${s.title}`}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setOpen(k))}
              >
                <div className="flex items-center gap-3">
                  <span className="w-11 h-11 rounded-[14px] flex items-center justify-center" style={{ background: 'var(--bg)' }}><Moji name={s.moji} size={26} /></span>
                  <h2 className="text-lg sm:text-xl font-extrabold" style={{ letterSpacing: '-0.02em', color: 'var(--tx)' }}>{s.title}</h2>
                </div>
                <p className="text-sm font-semibold" style={{ color: 'var(--txm)' }}>{s.line}</p>
                <div className="bento-peek">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.src} alt={s.alt} width={600} height={Math.round(600 / s.ratio)} style={{ aspectRatio: `${s.ratio}` }} loading="lazy" decoding="async" />
                </div>
                <span className="absolute top-5 right-5 w-9 h-9 rounded-full flex items-center justify-center" style={{ background: 'var(--bg)', color: 'var(--p)' }} aria-hidden>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                </span>
              </div>
            </Rise>
          );
        })}
      </div>

      {open && <Lightbox start={open} list={keys} onClose={() => setOpen(null)} />}
    </>
  );
}
