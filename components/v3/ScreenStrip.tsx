'use client';

import { useState } from 'react';

import { Lightbox } from '@/components/v3/Screen';
import { ALL_SCREENS, type ScreenKey } from '@/lib/screens';

/** Every real screen drifting past; hover pauses, tap opens it. */
export default function ScreenStrip() {
  const [open, setOpen] = useState<ScreenKey | null>(null);
  const list = [...ALL_SCREENS, ...ALL_SCREENS];
  return (
    <>
      <div className="v3-marquee" role="region" aria-label="App screens">
        <div className="v3-marquee-track" style={{ gap: 20, animationDuration: '60s', padding: '10px 0 30px' }}>
          {list.map((s, i) => (
            <button
              key={`${s.key}-${i}`}
              type="button"
              aria-hidden={i >= ALL_SCREENS.length}
              tabIndex={i >= ALL_SCREENS.length ? -1 : 0}
              aria-label={`Open: ${s.title}`}
              onClick={() => setOpen(s.key)}
              className="scr relative flex-shrink-0 cursor-zoom-in"
              style={{ width: 210, aspectRatio: `${s.ratio}`, transform: `rotate(${(i % 3) - 1}deg)` }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.src} alt={s.alt} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover" draggable={false} />
              <span aria-hidden className="scr-glare" />
            </button>
          ))}
        </div>
      </div>
      {open && <Lightbox start={open} onClose={() => setOpen(null)} />}
    </>
  );
}
