'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';

import { Moji } from '@/components/Brand';
import { ALL_SCREENS, SCREENS, type ScreenInfo, type ScreenKey } from '@/lib/screens';

/** Pulsing dots over a screen; tap or hover one to pop its label. */
export function Hotspots({ info, active, onPick, always = false }: { info: ScreenInfo; active?: number | null; onPick?: (i: number | null) => void; always?: boolean }) {
  const [local, setLocal] = useState<number | null>(null);
  const cur = active !== undefined ? active : local;
  const set = onPick ?? setLocal;
  return (
    <>
      {info.spots.map((s, i) => {
        const on = cur === i || always;
        const left = s.x > 60;
        return (
          <button
            key={s.label}
            type="button"
            aria-label={s.label}
            onMouseEnter={() => set(i)}
            onMouseLeave={() => set(null)}
            onFocus={() => set(i)}
            onBlur={() => set(null)}
            onClick={(e) => {
              e.stopPropagation();
              set(cur === i ? null : i);
            }}
            className="hs absolute"
            style={{ left: `${s.x}%`, top: `${s.y}%`, animationDelay: `${0.25 + i * 0.12}s` }}
          >
            <span className="hs-dot" />
            <span className={`hs-tip ${on ? 'hs-on' : ''} ${left ? 'hs-left' : ''}`}>{s.label}</span>
          </button>
        );
      })}
    </>
  );
}

/** A frameless real screen: rounded, lifted, with optional hotspots. Click opens the lightbox. */
export function Screen({
  k, width = 280, spots = false, zoom = true, className = '', style, priority = false, list,
}: {
  k: ScreenKey; width?: number | string; spots?: boolean; zoom?: boolean; className?: string; style?: CSSProperties; priority?: boolean; list?: ScreenKey[];
}) {
  const info = SCREENS[k];
  const [open, setOpen] = useState(false);
  return (
    <>
      <div
        className={`scr relative ${zoom ? 'cursor-zoom-in' : ''} ${className}`}
        style={{ width, aspectRatio: `${info.ratio}`, ...style }}
        onClick={zoom ? () => setOpen(true) : undefined}
        role={zoom ? 'button' : undefined}
        tabIndex={zoom ? 0 : undefined}
        aria-label={zoom ? `Open: ${info.title}` : undefined}
        onKeyDown={zoom ? (e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setOpen(true)) : undefined}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={info.src} alt={info.alt} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} decoding="async" className="absolute inset-0 w-full h-full object-cover" draggable={false} />
        <span aria-hidden className="scr-glare" />
        {spots && <Hotspots info={info} />}
      </div>
      {open && <Lightbox start={k} list={list} onClose={() => setOpen(false)} />}
    </>
  );
}

/** Full-screen pop-up: the screen large, its hotspots labelled, arrows to the next one. */
export function Lightbox({ start, list, onClose }: { start: ScreenKey; list?: ScreenKey[]; onClose: () => void }) {
  const keys = list ?? ALL_SCREENS.map((s) => s.key);
  const [i, setI] = useState(Math.max(0, keys.indexOf(start)));
  const [spot, setSpot] = useState<number | null>(null);
  const info = SCREENS[keys[i]];
  const go = (d: number) => {
    setSpot(null);
    setI((n) => (n + d + keys.length) % keys.length);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (typeof document === 'undefined') return null;
  return createPortal(
    <div className="lb" role="dialog" aria-modal="true" aria-label={info.title} onClick={onClose}>
      <div className="lb-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="lb-x" aria-label="Close" onClick={onClose}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
        <div key={info.key} className="lb-body">
          <div className="lb-shot relative" style={{ aspectRatio: `${info.ratio}` }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={info.src} alt={info.alt} className="absolute inset-0 w-full h-full object-cover" />
            <Hotspots info={info} active={spot} onPick={setSpot} />
          </div>
          <div className="lb-side">
            <span className="w-14 h-14 rounded-[18px] flex items-center justify-center" style={{ background: info.tint }}><Moji name={info.moji} size={34} /></span>
            <h3 className="text-2xl sm:text-3xl font-extrabold" style={{ letterSpacing: '-0.03em' }}>{info.title}</h3>
            <p className="text-base" style={{ color: 'var(--txm)' }}>{info.line}</p>
            <ul className="flex flex-col gap-2 mt-1">
              {info.spots.map((s, k) => (
                <li key={s.label}>
                  <button
                    type="button"
                    onMouseEnter={() => setSpot(k)}
                    onMouseLeave={() => setSpot(null)}
                    onClick={() => setSpot(spot === k ? null : k)}
                    className="lb-spot"
                    data-on={spot === k}
                  >
                    <span className="lb-num">{k + 1}</span>
                    {s.label}
                  </button>
                </li>
              ))}
            </ul>
            {keys.length > 1 && (
              <div className="flex items-center gap-2 mt-auto pt-3">
                <button type="button" className="lb-nav" aria-label="Previous screen" onClick={() => go(-1)}>‹</button>
                <span className="text-xs font-bold tabular-nums" style={{ color: 'var(--txm)' }}>{i + 1} / {keys.length}</span>
                <button type="button" className="lb-nav" aria-label="Next screen" onClick={() => go(1)}>›</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
