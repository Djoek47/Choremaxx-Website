'use client';

import { useEffect, useMemo, useState } from 'react';

import { AppleLogo } from '@/components/Brand';
import { normalizePromoCode, promoAppStoreUrl } from '@/lib/promo';

import styles from './promo.module.css';

type Platform = 'ios' | 'android' | 'desktop';

function platformOf(ua: string): Platform {
  if (/iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && 'ontouchend' in document)) return 'ios';
  if (/Android/i.test(ua)) return 'android';
  return 'desktop';
}

const SHOTS: [string, string][] = [
  ['tasks', 'Everyone’s own task list'],
  ['home', 'Today at a glance'],
  ['rewards', 'Rewards the kids can request'],
  ['rankings', 'The weekly leaderboard'],
  ['groceries', 'A grocery list that sorts itself'],
  ['shopping', 'Shopping in walking order'],
  ['poppins', 'Poppins, the AI assistant'],
];

export default function PromoClient({ code }: { code: string }) {
  const normalized = useMemo(() => normalizePromoCode(code), [code]);
  const storeUrl = useMemo(() => promoAppStoreUrl(normalized), [normalized]);
  const [name, setName] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [platform, setPlatform] = useState<Platform>('ios');

  useEffect(() => {
    setPlatform(platformOf(navigator.userAgent));
    if (!normalized) return;
    // One click per code per browser session, so reloads don't inflate the count.
    const key = `cmx-promo-${normalized}`;
    try {
      localStorage.setItem('cmx-promo-code', normalized);
      const known = sessionStorage.getItem(key);
      if (known !== null) {
        if (known) setName(known);
        return;
      }
      sessionStorage.setItem(key, '');
    } catch {}
    fetch('/api/promo-click', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        code: normalized,
        platform: platformOf(navigator.userAgent),
        referrer: document.referrer || null,
      }),
      keepalive: true,
    })
      .then((r) => r.json())
      .then((d: { ok?: boolean; name?: string }) => {
        if (!d?.ok || !d.name) return;
        setName(d.name);
        try {
          sessionStorage.setItem(key, d.name);
        } catch {}
      })
      .catch(() => {});
  }, [normalized]);

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(normalized);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {}
  }

  const delay = (n: number) => ({ animationDelay: `${n}s` });

  return (
    <div className={styles.page}>
      <div className={styles.backdrop} aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/icons/icon-coral.png" alt="" />
      </div>
      <div className={styles.wash} aria-hidden />

      <main className={styles.wrap}>
        <div className={`${styles.top} ${styles.in}`}>
          <span className={styles.pill}>
            <AppleLogo size={15} />
            Available on the App Store
          </span>
        </div>

        <section className={`${styles.glass} ${styles.hero} ${styles.in}`} style={delay(0.08)} aria-label="ChoreMaxx">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={styles.icon} src="/brand/icons/icon-coral.png" alt="ChoreMaxx app icon" width={124} height={124} />
          <h1 className={styles.name}>ChoreMaxx</h1>
          <p className={styles.tag}>Chores, rewards &amp; groceries for the whole family</p>

          {name ? <span className={styles.invite}>Invited by {name}</span> : null}

          <div className={styles.getrow}>
            {platform === 'android' ? (
              <p className={styles.notice}>Android is on the way. Open this link on an iPhone or iPad to get the app today.</p>
            ) : (
              <>
                <a className={styles.get} href={storeUrl} aria-label="Get ChoreMaxx on the App Store">
                  <AppleLogo size={22} />
                  Get
                </a>
                <span className={styles.fine}>Free to download · In-App Purchases</span>
              </>
            )}
          </div>
        </section>

        <section className={`${styles.glass} ${styles.facts} ${styles.in}`} style={delay(0.16)} aria-label="At a glance">
          <div className={styles.fact}><small>Free trial</small><b>7 days</b><span>to try it</span></div>
          <div className={styles.fact}><small>From</small><b>$6.99</b><span>per month</span></div>
          <div className={styles.fact}><small>Works on</small><b>iPhone</b><span>&amp; iPad</span></div>
        </section>

        <h2 className={`${styles.shotsHead} ${styles.in}`} style={delay(0.22)}>Preview</h2>
        <div className={styles.shots} role="region" aria-label="App screens" tabIndex={0}>
          {SHOTS.map(([k, alt], i) => (
            <div key={k} className={styles.shot} style={delay(0.28 + i * 0.07)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/screens/${k}.webp`} alt={alt} loading={i < 3 ? 'eager' : 'lazy'} decoding="async" />
            </div>
          ))}
        </div>

        {normalized ? (
          <section className={`${styles.glass} ${styles.code} ${styles.in}`} style={delay(0.5)} aria-label="Promoter code">
            <div className={styles.codeTop}>
              <div>
                <div className={styles.codeLabel}>Your code</div>
                <div className={styles.codeVal}>{normalized}</div>
              </div>
              <button type="button" className={styles.copy} data-done={copied} onClick={copyCode}>
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
            <ol className={styles.steps}>
              <li><span className={styles.n}>1</span><span>Get <b>ChoreMaxx</b> from the App Store</span></li>
              <li><span className={styles.n}>2</span><span>Open <b>Settings › Promoter code</b></span></li>
              <li><span className={styles.n}>3</span><span>Enter <b>{normalized}</b></span></li>
            </ol>
          </section>
        ) : null}

        <p className={styles.foot}>ChoreMaxx · choremaxx.app</p>
      </main>
    </div>
  );
}
