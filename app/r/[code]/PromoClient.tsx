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

  return (
    <div className={styles.page}>
      <div className={styles.glow} aria-hidden />
      <div className={styles.caustic} aria-hidden />
      <div className={styles.vignette} aria-hidden />
      <div className={styles.grain} aria-hidden />

      <main className={styles.stage}>
        <h1 className={`${styles.title} ${styles.t1}`}>Now Available</h1>
        <p className={`${styles.sub} ${styles.t2}`}>Choremaxx</p>

        <div className={styles.iconWrap}>
          <div className={styles.float}>
            <div className={styles.base} aria-hidden />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={styles.icon} src="/brand/icons/icon-coral.png" alt="ChoreMaxx app icon" width={240} height={240} />
            <div className={styles.sheen} aria-hidden />
            <div className={styles.sweep} aria-hidden />
          </div>
        </div>
        <div className={styles.reflection} aria-hidden />

        <div className={styles.t3}>
          {platform === 'android' ? (
            <p className={styles.notice}>Android is on the way. Open this link on an iPhone or iPad to get the app today.</p>
          ) : (
            <span className={styles.badgeWrap}>
              <a className={styles.badge} href={storeUrl} aria-label="Download ChoreMaxx on the App Store">
                <AppleLogo size={30} />
                <span className={styles.badgeText}>
                  <small>Download on the</small>
                  <b>App Store</b>
                </span>
              </a>
            </span>
          )}
        </div>

        {name || normalized ? (
          <section className={`${styles.liquid} ${styles.card} ${styles.t4}`} aria-label="Your invitation">
            {name ? (
              <div className={styles.invite}>
                <span className={styles.avatar} aria-hidden>{name.trim().charAt(0).toUpperCase()}</span>
                <span>Invited by <b>{name}</b></span>
              </div>
            ) : null}
            {name && normalized ? <div className={styles.divider} aria-hidden /> : null}
            {normalized ? (
              <>
                <div className={styles.codeRow}>
                  <div>
                    <div className={styles.codeLabel}>Promoter code</div>
                    <div className={styles.codeVal}>{normalized}</div>
                  </div>
                  <button type="button" className={styles.copy} data-done={copied} onClick={copyCode}>
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
                <p className={styles.hint}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden><circle cx="12" cy="12" r="9" /><path d="M12 8v5M12 16.5v.01" /></svg>
                  <span>After you install, enter it in <b>Settings › Promoter code</b>.</span>
                </p>
              </>
            ) : null}
          </section>
        ) : null}
      </main>
    </div>
  );
}
