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
      <div className={styles.vignette} aria-hidden />

      <main className={styles.stage}>
        <h1 className={`${styles.title} ${styles.t1}`}>Now Available</h1>
        <p className={`${styles.sub} ${styles.t2}`}>Choremaxx</p>

        <div className={styles.iconWrap}>
          <div className={styles.base} aria-hidden />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={styles.icon} src="/brand/icons/icon-coral.png" alt="ChoreMaxx app icon" width={250} height={250} />
          <div className={styles.sheen} aria-hidden />
        </div>

        <div className={styles.t3}>
          {platform === 'android' ? (
            <p className={styles.notice}>Android is on the way. Open this link on an iPhone or iPad to get the app today.</p>
          ) : (
            <a className={styles.badge} href={storeUrl} aria-label="Download ChoreMaxx on the App Store">
              <AppleLogo size={30} />
              <span className={styles.badgeText}>
                <small>Download on the</small>
                <b>App Store</b>
              </span>
            </a>
          )}
        </div>

        {name || normalized ? (
          <div className={`${styles.extras} ${styles.t4}`}>
            {name ? <span className={`${styles.glass} ${styles.invite}`}>Invited by {name}</span> : null}
            {normalized ? (
              <>
                <div className={`${styles.glass} ${styles.codeBox}`}>
                  <span className={styles.codeVal}>{normalized}</span>
                  <button type="button" className={styles.copy} data-done={copied} onClick={copyCode}>
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
                <p className={styles.hint}>After you install, enter this code in <b>Settings › Promoter code</b>.</p>
              </>
            ) : null}
          </div>
        ) : null}
      </main>
    </div>
  );
}
