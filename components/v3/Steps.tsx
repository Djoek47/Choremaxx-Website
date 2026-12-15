'use client';

import { useEffect, useRef, useState } from 'react';

import { Moji } from '@/components/Brand';
import Rise from '@/components/v3/Rise';
import { Screen } from '@/components/v3/Screen';
import { SCREENS, type ScreenKey } from '@/lib/screens';

const STEPS: { k: ScreenKey; title: string; line: string; color: string; moji: string }[] = [
  { k: 'inbox', title: 'Bring the family in', line: 'Two admins. Kids join with a link.', color: '#D85A30', moji: 'heartHome' },
  { k: 'tasks', title: 'Pick the chores', line: '150 ready-made. Tap to assign.', color: '#EF9F27', moji: 'broom' },
  { k: 'rankings', title: 'They tap Complete', line: 'Gain XP, Win the week.', color: '#378ADD', moji: 'sparkles' },
  { k: 'rewards', title: 'Cash it in', line: 'Rewards they actually want.', color: '#7F77DD', moji: 'gift' },
];

export default function Steps() {
  const wrap = useRef<HTMLDivElement | null>(null);
  const [fill, setFill] = useState(0);

  useEffect(() => {
    const on = () => {
      const el = wrap.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      setFill(Math.min(1, Math.max(0, (vh * 0.6 - r.top) / r.height)));
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on, { passive: true });
    return () => {
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
    };
  }, []);

  return (
    <div ref={wrap} className="relative flex flex-col gap-14 sm:gap-20">
      <div aria-hidden className="steps-line"><div className="steps-fill" style={{ height: `${fill * 100}%` }} /></div>
      {STEPS.map((s, i) => {
        const flip = i % 2 === 1;
        const reached = fill >= (i + 0.25) / STEPS.length;
        return (
          <div key={s.k} className="relative grid min-[900px]:grid-cols-2 gap-8 min-[900px]:gap-20 items-center pl-16 min-[900px]:pl-0">
            <span
              aria-hidden
              className="absolute left-0 min-[900px]:left-1/2 top-0 min-[900px]:top-1/2 min-[900px]:-translate-x-1/2 min-[900px]:-translate-y-1/2 z-10 w-14 h-14 rounded-full flex items-center justify-center text-xl font-extrabold text-white transition-all duration-500"
              style={{ color: reached ? '#fff' : 'var(--tx)', background: reached ? s.color : 'var(--track)', boxShadow: reached ? `0 0 0 6px var(--bg), 0 0 0 9px ${s.color}55` : '0 0 0 6px var(--bg)', transform: reached ? undefined : 'scale(.85)' }}
            >
              {i + 1}
            </span>
            <Rise from={flip ? 'right' : 'left'} className={`flex flex-col gap-3 ${flip ? 'min-[900px]:order-2 min-[900px]:pl-6' : 'min-[900px]:items-end min-[900px]:text-right min-[900px]:pr-6'}`}>
              <span className="w-16 h-16 rounded-[20px] flex items-center justify-center wiggle" style={{ background: `${s.color}22` }}><Moji name={s.moji} size={38} /></span>
              <h2 className="text-balance" style={{ fontSize: 'clamp(1.8rem, 3.4vw, 2.6rem)' }}>{s.title}</h2>
              <p className="text-lg sm:text-xl font-semibold" style={{ color: 'var(--txm)' }}>{s.line}</p>
            </Rise>
            <Rise from="pop" delay={0.1} className={`flex justify-center ${flip ? '' : 'min-[900px]:justify-start'} ${flip ? 'min-[900px]:justify-end' : ''}`}>
              <div className="relative">
                <div aria-hidden className="absolute -inset-6 rounded-[40px] rotate-[-4deg]" style={{ background: `${s.color}1f` }} />
                <Screen k={s.k} width="min(260px, 64vw)" spots list={STEPS.map((x) => x.k)} />
                <span className="sr-only">{SCREENS[s.k].alt}</span>
              </div>
            </Rise>
          </div>
        );
      })}
    </div>
  );
}
