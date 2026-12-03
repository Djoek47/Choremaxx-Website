'use client';

import { useState } from 'react';

const FAQ: { q: string; a: string }[] = [
  { q: 'Who can assign tasks?', a: 'Admins — two per household. Sidekicks complete their own tasks.' },
  { q: 'What happens if a task gets missed?', a: 'Late but before midnight: less XP, streak kept. After midnight it expires.' },
  { q: 'Do I have to check every chore?', a: 'No. XP lands when they tap Complete. Ask for a photo if you want proof.' },
  { q: 'Can kids share one phone or tablet?', a: 'Yes. Each family member taps their own profile and gets their own view.' },
  { q: 'What are Poppins tokens?', a: 'Poppins runs on tokens. Subscribers get 300 a month; top-up packs never expire. Kids never see Poppins.' },
  { q: 'Does ChoreMaxx move money?', a: 'No. Allowance is a tracker. You pay it your way.' },
  { q: 'Going on vacation?', a: 'Turn on Recess. Tasks pause and every streak freezes.' },
  { q: 'Is there an Android version?', a: 'It’s on the way. iPhone and iPad today.' },
  { q: 'Is my family’s data safe?', a: 'It’s encrypted, never sold, and you can export or delete it in the app.' },
];

export default function SupportFaq() {
  const [open, setOpen] = useState(0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {FAQ.map((f, i) => {
        const isOpen = open === i;
        return (
          <div
            key={f.q}
            style={{
              padding: '20px 24px', borderRadius: 22, background: 'var(--gl)',
              border: `1px solid ${isOpen ? 'color-mix(in srgb,var(--p) 36%,transparent)' : 'var(--glb)'}`,
              backdropFilter: 'blur(26px) saturate(175%)', boxShadow: 'var(--shadow)', transition: 'border-color .3s',
            }}
          >
            <button
              type="button"
              onClick={() => setOpen(isOpen ? -1 : i)}
              aria-expanded={isOpen}
              style={{
                width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 18,
                padding: 0, background: 'transparent', border: 'none', cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit',
              }}
            >
              <span style={{ fontSize: 15, fontWeight: 650, letterSpacing: '-.015em', color: 'var(--tx)' }}>{f.q}</span>
              <span
                style={{
                  flexShrink: 0, width: 26, height: 26, borderRadius: 999, display: 'grid', placeItems: 'center',
                  transition: 'transform .35s cubic-bezier(.22,1,.36,1), background .3s, color .3s',
                  background: isOpen ? 'var(--p)' : 'color-mix(in srgb,var(--bgs) 70%,transparent)',
                  color: isOpen ? '#fff' : 'var(--txm)',
                  transform: isOpen ? 'rotate(135deg)' : 'none',
                }}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>
            </button>
            {isOpen ? (
              <p style={{ margin: '14px 0 0', fontSize: 14.5, lineHeight: 1.7, color: 'var(--txm)' }}>{f.a}</p>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
