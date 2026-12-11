'use client';

import { useEffect, useMemo, useState } from 'react';

import { AppleLogo } from '@/components/Brand';
import { normalizePromoCode, normalizePromoTag, promoAppStoreUrl, promoRedeemUrl } from '@/lib/promo';

import styles from './promo.module.css';

type Platform = 'ios' | 'android' | 'desktop';
type Click = { name: string | null; offerCode: string | null };

function platformOf(ua: string): Platform {
  if (/iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && 'ontouchend' in document)) return 'ios';
  if (/Android/i.test(ua)) return 'android';
  return 'desktop';
}

/**
 * choremaxx.app/r/<code>[?c=<tag>] — a promoter's link.
 *
 * The visitor never types or pastes anything. Credit is automatic:
 *  - the visit is counted here (per promoter and per ?c= tag);
 *  - the App Store link carries the promoter as Apple campaign (ct), so App Store Connect counts
 *    downloads, sales and proceeds per promoter;
 *  - with the promoter's Apple offer code set, the badge opens Apple's redeem page with the
 *    offer filled in, and Apple tags every subscription;
 *  - with the app already installed, the link opens it and the household is credited.
 */
export default function PromoClient({ code, tag }: { code: string; tag: string }) {
  const normalized = useMemo(() => normalizePromoCode(code), [code]);
  const linkTag = useMemo(() => normalizePromoTag(tag), [tag]);
  const [info, setInfo] = useState<Click>({ name: null, offerCode: null });
  const [platform, setPlatform] = useState<Platform>('ios');

  useEffect(() => {
    const p = platformOf(navigator.userAgent);
    setPlatform(p);
    if (!normalized) return;
    try {
      localStorage.setItem('cmx-promo-code', normalized);
    } catch {}
    const ios = p === 'ios';
    let sent = false;
    // On iPhone the link goes straight on to the App Store, the way creator links usually do:
    // as soon as the visit is counted, or after a short wait if the network is slow.
    const goOn = (offerCode: string | null) => {
      if (!ios || sent) return;
      sent = true;
      window.location.replace(offerCode ? promoRedeemUrl(offerCode) : promoAppStoreUrl(normalized, linkTag));
    };
    const fallback = window.setTimeout(() => goOn(null), 1800);
    // The server counts one visit per visitor per day, so reloads don't inflate the count.
    fetch('/api/promo-click', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        code: normalized,
        tag: linkTag || null,
        platform: p,
        referrer: document.referrer || null,
      }),
      keepalive: true,
    })
      .then((r) => r.json())
      .then((d: { ok?: boolean; name?: string; offerCode?: string | null }) => {
        if (d?.ok) setInfo({ name: d.name ?? null, offerCode: d.offerCode ?? null });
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

        {info.name ? (
          <div className={`${styles.liquid} ${styles.invitePill} ${styles.t4}`}>
            <span className={styles.avatar} aria-hidden>{info.name.trim().charAt(0).toUpperCase()}</span>
            <span>Invited by <b>{info.name}</b></span>
          </div>
        ) : null}
      </main>
    </div>
  );
}
