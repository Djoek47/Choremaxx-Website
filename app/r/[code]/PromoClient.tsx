'use client';

import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';

import { normalizePromoCode, normalizePromoTag, promoAppStoreUrl, promoRedeemUrl } from '@/lib/promo';

import styles from '../../auth/callback/bridge.module.css';

function platformOf(ua: string): 'ios' | 'android' | 'desktop' {
  if (/iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && 'ontouchend' in document)) return 'ios';
  if (/Android/i.test(ua)) return 'android';
  return 'desktop';
}

type Click = { name: string | null; click: string | null; offerCode: string | null };

/**
 * choremaxx.app/r/<code>[?c=<tag>] — a promoter's link.
 *
 * Nobody types anything:
 *  - With the promoter's Apple offer code set, the button opens Apple's redeem page: the offer is
 *    filled in and Apple tags the subscription, so it's credited automatically.
 *  - The button also copies this exact link (with its click key). The app offers a one-tap
 *    "Paste" on first launch, which links the household to this click and its tag.
 *  - With the app already installed, the link opens it directly and is credited the same way.
 */
export default function PromoClient({ code, tag }: { code: string; tag: string }) {
  const normalized = useMemo(() => normalizePromoCode(code), [code]);
  const linkTag = useMemo(() => normalizePromoTag(tag), [tag]);
  const [info, setInfo] = useState<Click>({ name: null, click: null, offerCode: null });

  useEffect(() => {
    if (!normalized) return;
    try {
      localStorage.setItem('cmx-promo-code', normalized);
    } catch {}
    fetch('/api/promo-click', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        code: normalized,
        tag: linkTag || null,
        platform: platformOf(navigator.userAgent),
        referrer: document.referrer || null,
      }),
      keepalive: true,
    })
      .then((r) => r.json())
      .then((d: { ok?: boolean; name?: string; click?: string; offerCode?: string | null }) => {
        if (d?.ok) setInfo({ name: d.name ?? null, click: d.click ?? null, offerCode: d.offerCode ?? null });
      })
      .catch(() => {});
  }, [normalized, linkTag]);

  const storeUrl = info.offerCode ? promoRedeemUrl(info.offerCode) : promoAppStoreUrl(normalized, linkTag);

  /** The link the app recognises when pasted: who, which tag, which click. */
  const pasteLink = useMemo(() => {
    if (!normalized) return '';
    const q = new URLSearchParams();
    if (linkTag) q.set('c', linkTag);
    if (info.click) q.set('k', info.click);
    const qs = q.toString();
    return `https://www.choremaxx.app/r/${normalized}${qs ? `?${qs}` : ''}`;
  }, [normalized, linkTag, info.click]);

  async function goToStore(e: React.MouseEvent<HTMLAnchorElement>) {
    if (!pasteLink) return;
    e.preventDefault();
    try {
      // Inside the tap, so Safari allows it. Lets the app link this install with one tap later.
      await navigator.clipboard.writeText(pasteLink);
    } catch {}
    window.location.href = storeUrl;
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
        <p className={styles.sub}>{info.name ? `Invited by ${info.name}` : 'Chores, rewards and streaks for the whole family.'}</p>

        <div className={styles.actions}>
          <a className={styles.primary} href={storeUrl} onClick={goToStore}>
            {info.offerCode ? 'Get the offer on the App Store' : 'Get it on the App Store'}
          </a>
        </div>

        {normalized ? (
          <p className={styles.help}>
            When you open Choremaxx, tap <strong>Paste</strong> when it asks who sent you, so {info.name ?? 'they'} get credit.
          </p>
        ) : null}
      </main>
    </div>
  );
}
