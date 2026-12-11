'use client';

import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';

import { normalizePromoCode, promoAppStoreUrl } from '@/lib/promo';

import styles from '../../auth/callback/bridge.module.css';

function platformOf(ua: string): 'ios' | 'android' | 'desktop' {
  if (/iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && 'ontouchend' in document)) return 'ios';
  if (/Android/i.test(ua)) return 'android';
  return 'desktop';
}

export default function PromoClient({ code }: { code: string }) {
  const normalized = useMemo(() => normalizePromoCode(code), [code]);
  const storeUrl = useMemo(() => promoAppStoreUrl(normalized), [normalized]);
  const [name, setName] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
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
    <div className={styles.bridge}>
      <div className={styles.wash} aria-hidden />
      <div className={styles.blobA} aria-hidden />
      <div className={styles.blobB} aria-hidden />

      <main className={styles.main}>
        <div className={styles.brand}>
          <Image src="/emails/logo-mark.png" alt="" width={64} height={64} priority className={styles.mark} />
          <p className={styles.wordmark} aria-label="choremaxx">
            <span className={styles.chore}>chore</span>
            <span className={styles.maxx}>maxx</span>
          </p>
        </div>

        <h1 className={styles.title}>Make chores the game of the house</h1>
        <p className={styles.sub}>{name ? `Invited by ${name}` : 'Chores, rewards and streaks for the whole family.'}</p>

        <div className={styles.actions}>
          <a className={styles.primary} href={storeUrl}>
            Get it on the App Store
          </a>
          {normalized ? (
            <button type="button" className={styles.secondary} onClick={copyCode} style={{ cursor: 'pointer', font: 'inherit', fontWeight: 700 }}>
              {copied ? 'Code copied' : `Copy code ${normalized}`}
            </button>
          ) : null}
        </div>

        {normalized ? (
          <p className={styles.help}>
            After you install, open Settings › Promoter code in Choremaxx and enter <strong>{normalized}</strong>.
          </p>
        ) : null}
      </main>
    </div>
  );
}
