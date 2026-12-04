'use client';

import { useEffect, useRef, useState } from 'react';

import { Moji } from '@/components/Brand';

type Scope = 'account' | 'household';
type Platform = 'ios' | 'android' | 'unsure';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const STEPS = ['What', 'You', 'Confirm'];

const REASONS: [string, string][] = [
  ['not_using', 'I don’t use it enough'],
  ['too_expensive', 'Too expensive'],
  ['privacy', 'Privacy concerns'],
  ['switching', 'Switching to another app'],
  ['other', 'Something else'],
];

/** Where each store keeps subscriptions: deleting an account does not cancel one. */
const CANCEL: Record<'ios' | 'android', { store: string; where: string }> = {
  ios: { store: 'App Store', where: 'Settings › Apple ID › Subscriptions' },
  android: { store: 'Google Play', where: 'Google Play › Payments & subscriptions › Subscriptions' },
};

const honeypot: React.CSSProperties = { position: 'absolute', width: 1, height: 1, padding: 0, margin: -1, overflow: 'hidden', clip: 'rect(0 0 0 0)', border: 0 };

function Card({ on, onClick, moji, title, line, tone }: { on: boolean; onClick: () => void; moji: string; title: string; line: string; tone: string }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={on}
      onClick={onClick}
      className="text-left rounded-[24px] p-5 flex items-start gap-4 transition-all duration-300"
      style={{
        background: on ? tone : 'var(--bgs)',
        border: `2px solid ${on ? 'var(--p)' : 'var(--bd)'}`,
        boxShadow: on ? '0 5px 0 var(--p-d)' : '0 4px 0 var(--bd)',
        transform: on ? 'translateY(-2px)' : 'none',
      }}
    >
      <span className="w-12 h-12 rounded-[16px] flex items-center justify-center flex-shrink-0" style={{ background: 'var(--bg)' }}><Moji name={moji} size={28} /></span>
      <span className="flex-1 min-w-0">
        <span className="block text-base font-extrabold" style={{ color: 'var(--tx)', letterSpacing: '-0.01em' }}>{title}</span>
        <span className="block text-sm mt-1" style={{ color: 'var(--txm)' }}>{line}</span>
      </span>
      <span className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1 transition-all duration-300" style={{ background: on ? 'var(--p)' : 'transparent', border: `2px solid ${on ? 'var(--p)' : 'var(--track)'}` }} aria-hidden>
        {on && <svg className="pop" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 13l4 4L19 7" /></svg>}
      </span>
    </button>
  );
}

const field: React.CSSProperties = { padding: '14px 16px', borderRadius: 16, border: '1.5px solid var(--bd)', background: 'var(--bg)', color: 'var(--tx)', fontSize: 16, fontFamily: 'inherit', outline: 'none', width: '100%' };

export default function DeleteRequest() {
  const [step, setStep] = useState(0);
  const [scope, setScope] = useState<Scope>('account');
  const [copy, setCopy] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [platform, setPlatform] = useState<Platform>('unsure');
  const [reason, setReason] = useState('');
  const [note, setNote] = useState('');
  const [confirm, setConfirm] = useState(false);
  const [company, setCompany] = useState('');
  const [sending, setSending] = useState(false);
  const [err, setErr] = useState('');
  const [done, setDone] = useState<{ ref: string } | null>(null);
  const top = useRef<HTMLDivElement>(null);

  /* Links from the app can open this page with the details already filled in:
   * /delete-account?name=…&email=…&platform=ios|android&scope=household */
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const n = q.get('name'); const e = q.get('email'); const p = q.get('platform');
    if (n) setName(n.slice(0, 80));
    if (e) setEmail(e.slice(0, 160));
    if (p === 'ios' || p === 'android') setPlatform(p);
    if (q.get('scope') === 'household') setScope('household');
  }, []);

  const go = (n: number) => {
    setErr('');
    setStep(n);
    top.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  function next() {
    if (step === 1) {
      if (!name.trim()) return setErr('Add your name so we know who to reply to.');
      if (!EMAIL_RE.test(email.trim())) return setErr('Enter the email address on your ChoreMaxx account.');
    }
    go(step + 1);
  }

  async function send() {
    if (sending) return;
    if (!confirm) return setErr('Tick the box to confirm you understand this can’t be undone.');
    setSending(true);
    setErr('');
    try {
      const res = await fetch('/api/delete-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scope, copy, name, email, platform, reason, note, confirm, company }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; ref?: string; error?: string };
      if (!res.ok || !data.ok) {
        setErr(data.error ?? 'Could not send right now. Please email privacy@choremaxx.app.');
        return;
      }
      setDone({ ref: data.ref ?? 'DEL' });
      top.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch {
      setErr('Network problem. Check your connection, or email privacy@choremaxx.app.');
    } finally {
      setSending(false);
    }
  }

  const sub = platform === 'ios' || platform === 'android' ? CANCEL[platform] : null;

  /* ── Sent ── */
  if (done) {
    const steps = [
      ['mic', `We email ${email.trim()} to check it’s really you.`],
      ...(copy ? [['book', 'We send you a copy of your data first, so you can keep it.']] : []),
      ['check', `Once you reply, your ${scope === 'household' ? 'account and household are' : 'account is'} deleted, within 30 days.`],
    ];
    return (
      <div ref={top} className="rounded-[32px] p-7 sm:p-10 flex flex-col items-center text-center gap-6 scroll-mt-24" style={{ background: 'linear-gradient(160deg, var(--tint-5), var(--grad-end))', border: '1px solid var(--bd)', boxShadow: '0 6px 0 var(--bd)' }}>
        <span className="w-20 h-20 rounded-full flex items-center justify-center pop" style={{ background: '#2E9E74', boxShadow: '0 5px 0 #207A59' }}>
          <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 13l4 4L19 7" /></svg>
        </span>
        <div>
          <h2 className="text-balance" style={{ fontSize: 'clamp(1.7rem, 3.4vw, 2.4rem)' }}>Request sent.</h2>
          <p className="mt-2 text-base font-bold" style={{ color: 'var(--txm)' }}>Your reference: <span className="mono" style={{ color: 'var(--tx)' }}>{done.ref}</span></p>
        </div>
        <ol className="flex flex-col gap-3 w-full max-w-md text-left">
          {steps.map(([m, t], i) => (
            <li key={t} className="hero-in flex items-center gap-3 rounded-[18px] px-4 py-3" style={{ background: 'var(--bg)', border: '1px solid var(--bd)', animationDelay: `${0.15 + i * 0.12}s` }}>
              <span className="w-9 h-9 rounded-[12px] flex items-center justify-center flex-shrink-0" style={{ background: 'var(--pl)' }}><Moji name={m} size={22} /></span>
              <span className="text-sm font-bold" style={{ color: 'var(--tx)' }}>{t}</span>
            </li>
          ))}
        </ol>
        {sub && (
          <p className="max-w-md text-sm font-semibold rounded-[16px] px-4 py-3" style={{ background: 'var(--tint-2)', color: 'var(--ink-deep)' }}>
            Don’t forget: deleting your account doesn’t cancel your plan. Cancel it in {sub.where}.
          </p>
        )}
        <p className="text-sm" style={{ color: 'var(--txm)' }}>Changed your mind? Just don’t reply. Nothing is deleted until you do.</p>
      </div>
    );
  }

  /* ── Form ── */
  return (
    <div ref={top} className="scroll-mt-24 rounded-[32px] p-5 sm:p-9 flex flex-col gap-7" style={{ background: 'var(--bgs)', border: '1px solid var(--bd)', boxShadow: '0 6px 0 var(--bd)' }}>
      {/* Stepper */}
      <ol className="flex items-center" aria-label="Progress">
        {STEPS.map((s, i) => (
          <li key={s} className="flex items-center flex-1 last:flex-none" aria-current={i === step ? 'step' : undefined}>
            <span className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-extrabold transition-all duration-500" style={{ background: i <= step ? 'var(--p)' : 'var(--track)', color: i <= step ? '#fff' : 'var(--txm)', boxShadow: i === step ? '0 0 0 5px color-mix(in srgb, var(--p) 22%, transparent)' : 'none' }}>
                {i < step ? <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 13l4 4L19 7" /></svg> : i + 1}
              </span>
              <span className="hidden sm:inline text-sm font-extrabold" style={{ color: i <= step ? 'var(--tx)' : 'var(--txm)' }}>{s}</span>
            </span>
            {i < STEPS.length - 1 && <span aria-hidden className="flex-1 h-1 mx-3 rounded-full overflow-hidden" style={{ background: 'var(--track)' }}><span className="block h-full rounded-full transition-all duration-500" style={{ width: i < step ? '100%' : '0%', background: 'var(--p)' }} /></span>}
          </li>
        ))}
      </ol>

      <div key={step} className="hero-in flex flex-col gap-6" style={{ animationDuration: '.45s' }}>
        {step === 0 && (
          <>
            <div>
              <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)' }}>What should we delete?</h2>
              <p className="mt-1 text-base font-semibold" style={{ color: 'var(--txm)' }}>You can also do this yourself in the app: Settings › Delete account.</p>
            </div>
            <div role="radiogroup" aria-label="What to delete" className="grid md:grid-cols-2 gap-3">
              <Card on={scope === 'account'} onClick={() => setScope('account')} moji="seedling" title="Just my account" line="Your profile and sign-in. The family’s shared tasks stay for the others." tone="var(--tint-1)" />
              <Card on={scope === 'household'} onClick={() => setScope('household')} moji="home" title="My account and the household" line="For owners. Removes shared tasks, groceries and rewards for everyone." tone="var(--tint-2)" />
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={copy}
              onClick={() => setCopy((v) => !v)}
              className="flex items-center gap-4 rounded-[24px] p-5 text-left transition-all duration-300"
              style={{ background: copy ? 'var(--tint-5)' : 'var(--bg)', border: `2px solid ${copy ? '#2E9E74' : 'var(--bd)'}` }}
            >
              <span className="w-12 h-12 rounded-[16px] flex items-center justify-center flex-shrink-0" style={{ background: 'var(--bgs)' }}><Moji name="book" size={28} /></span>
              <span className="flex-1">
                <span className="block text-base font-extrabold" style={{ color: 'var(--tx)' }}>Send me a copy of my data first</span>
                <span className="block text-sm mt-1" style={{ color: 'var(--txm)' }}>We email it to you before we delete anything, so you can keep it.</span>
              </span>
              <span className="relative w-14 h-8 rounded-full flex-shrink-0 transition-colors duration-300" style={{ background: copy ? '#2E9E74' : 'var(--track)' }} aria-hidden>
                <span className="absolute top-1 w-6 h-6 rounded-full bg-white transition-all duration-300" style={{ left: copy ? 28 : 4, boxShadow: '0 2px 6px rgba(0,0,0,.25)' }} />
              </span>
            </button>
          </>
        )}

        {step === 1 && (
          <>
            <div>
              <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)' }}>Who’s asking?</h2>
              <p className="mt-1 text-base font-semibold" style={{ color: 'var(--txm)' }}>Use the email on your ChoreMaxx account. We reply there to check it’s you.</p>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <label className="flex flex-col gap-1.5 text-sm font-extrabold" style={{ color: 'var(--tx)' }}>
                Your name
                <input style={field} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" maxLength={80} placeholder="Alex Martin" />
              </label>
              <label className="flex flex-col gap-1.5 text-sm font-extrabold" style={{ color: 'var(--tx)' }}>
                Account email
                <input style={field} type="email" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" maxLength={160} placeholder="you@example.com" />
              </label>
            </div>

            <fieldset className="flex flex-col gap-2.5">
              <legend className="text-sm font-extrabold mb-1" style={{ color: 'var(--tx)' }}>Where do you pay for ChoreMaxx?</legend>
              <div className="seg" style={{ gridTemplateColumns: 'repeat(3, 1fr)', width: '100%' }} role="radiogroup">
                <span aria-hidden className="seg-thumb" style={{ width: 'calc(33.333% - 3.4px)', transform: `translateX(${platform === 'ios' ? 0 : platform === 'android' ? 100 : 200}%)` }} />
                {([['ios', 'Apple'], ['android', 'Android'], ['unsure', 'Not sure']] as [Platform, string][]).map(([k, t]) => (
                  <button key={k} type="button" role="radio" aria-checked={platform === k} aria-pressed={platform === k} onClick={() => setPlatform(k)} style={{ padding: '11px 8px' }}>{t}</button>
                ))}
              </div>
              {sub && (
                <p className="hero-in text-sm font-semibold rounded-[16px] px-4 py-3" style={{ background: 'var(--tint-2)', color: 'var(--ink-deep)', animationDuration: '.35s' }} key={platform}>
                  Deleting your account doesn’t cancel your plan. To cancel: {sub.where}.
                </p>
              )}
            </fieldset>

            <fieldset className="flex flex-col gap-2.5">
              <legend className="text-sm font-extrabold mb-1" style={{ color: 'var(--tx)' }}>Why are you leaving? <span style={{ color: 'var(--txm)', fontWeight: 600 }}>(optional)</span></legend>
              <div className="flex flex-wrap gap-2" role="radiogroup">
                {REASONS.map(([k, t]) => (
                  <button key={k} type="button" role="radio" aria-checked={reason === k} onClick={() => setReason(reason === k ? '' : k)} className="tour-chip" aria-selected={reason === k} style={{ padding: '9px 15px' }}>{t}</button>
                ))}
              </div>
            </fieldset>

            <label className="flex flex-col gap-1.5 text-sm font-extrabold" style={{ color: 'var(--tx)' }}>
              Anything else? <span style={{ color: 'var(--txm)', fontWeight: 600 }}>(optional)</span>
              <textarea style={{ ...field, minHeight: 96, resize: 'vertical' }} value={note} onChange={(e) => setNote(e.target.value)} maxLength={2000} placeholder="Tell us what we could have done better." />
            </label>
          </>
        )}

        {step === 2 && (
          <>
            <div>
              <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)' }}>Check and send.</h2>
              <p className="mt-1 text-base font-semibold" style={{ color: 'var(--txm)' }}>Nothing is deleted yet. We email you first to confirm it’s really you.</p>
            </div>
            <dl className="rounded-[24px] overflow-hidden" style={{ background: 'var(--bg)', border: '1px solid var(--bd)' }}>
              {[
                ['Delete', scope === 'household' ? 'My account and the whole household' : 'Just my account'],
                ['Data copy first', copy ? 'Yes, email it to me' : 'No'],
                ['Name', name.trim()],
                ['Account email', email.trim()],
                ['Pays through', platform === 'ios' ? 'Apple' : platform === 'android' ? 'Google Play' : 'Not sure'],
              ].map(([k, v], i) => (
                <div key={k} className="flex items-baseline justify-between gap-4 px-5 py-3.5" style={{ borderTop: i ? '1px solid var(--bd)' : 'none' }}>
                  <dt className="text-sm font-bold" style={{ color: 'var(--txm)' }}>{k}</dt>
                  <dd className="text-sm font-extrabold text-right break-all" style={{ color: 'var(--tx)' }}>{v}</dd>
                </div>
              ))}
            </dl>
            <label className="flex items-start gap-3 cursor-pointer rounded-[20px] p-4" style={{ background: 'var(--tint-1)', border: '1px solid var(--bd)' }}>
              <input type="checkbox" checked={confirm} onChange={(e) => setConfirm(e.target.checked)} className="mt-0.5 w-5 h-5 flex-shrink-0" style={{ accentColor: 'var(--p)' }} />
              <span className="text-sm font-bold" style={{ color: 'var(--ink-deep)' }}>
                I understand this can’t be undone. {scope === 'household' ? 'The whole household and its shared content will be deleted for everyone.' : 'I’d need a new account to use ChoreMaxx again.'}
              </span>
            </label>
            <input style={honeypot} tabIndex={-1} autoComplete="off" aria-hidden="true" name="company" value={company} onChange={(e) => setCompany(e.target.value)} />
          </>
        )}

        <p role="alert" aria-live="polite" className="text-sm font-extrabold" style={{ color: '#C2372B', minHeight: err ? undefined : 0 }}>{err}</p>

        <div className="flex flex-wrap items-center justify-between gap-3">
          {step > 0 ? <button type="button" className="btn-ghost" onClick={() => go(step - 1)}>Back</button> : <span />}
          {step < 2 ? (
            <button type="button" className="btn-primary" onClick={next}>Continue</button>
          ) : (
            <button type="button" className="btn-primary" disabled={sending} onClick={send} style={{ background: 'linear-gradient(180deg, #D8504B, #C2372B)' }}>{sending ? 'Sending…' : 'Send delete request'}</button>
          )}
        </div>
      </div>
    </div>
  );
}
