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
 * The visitor never types or pastes anything. Credit is automatic:
 *  - the visit is counted here (per promoter and per ?c= tag);
 *  - the App Store link carries the promoter as Apple campaign (ct), so App Store Connect counts
 *    downloads, sales and proceeds per promoter;
 *  - with the promoter's Apple offer code set, the button opens Apple's redeem page with the
 *    offer filled in, like a creator code already in the cart, and Apple tags every subscription;
 *  - with the app already installed, the link opens it and the household is credited.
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
    const ios = platformOf(navigator.userAgent) === 'ios';
    let sent = false;
    // On iPhone the link goes straight on to the App Store, the way creator links usually do:
    // as soon as the visit is counted, or after a short wait if the network is slow.
    const goOn = (offerCode: string | null) => {
      if (!ios || sent) return;
      sent = true;
      window.location.replace(offerCode ? promoRedeemUrl(offerCode) : promoAppStoreUrl(normalized, linkTag));
    };
    const fallback = window.setTimeout(() => goOn(null), 1800);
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
        window.clearTimeout(fallback);
        goOn(d?.ok ? d.offerCode ?? null : null);
      })
      .catch(() => {
        window.clearTimeout(fallback);
        goOn(null);
      });
    return () => window.clearTimeout(fallback);
  }, [normalized, linkTag]);

  const storeUrl = info.offerCode ? promoRedeemUrl(info.offerCode) : promoAppStoreUrl(normalized, linkTag);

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
          <a className={styles.primary} href={storeUrl}>
            {info.offerCode ? 'Get the offer on the App Store' : 'Get it on the App Store'}
          </a>
        </div>

      </main>
    </div>
  );
}
