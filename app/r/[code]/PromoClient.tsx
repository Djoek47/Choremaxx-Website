'use client';

import { useEffect, useMemo, useState } from 'react';

import { AppleLogo } from '@/components/Brand';
import { normalizePromoCode, normalizePromoTag, promoAppStoreUrl, promoRedeemUrl } from '@/lib/promo';

import styles from './promo.module.css';

type Platform = 'ios' | 'android' | 'desktop';
type Click = { name: string | null; click: string | null; offerCode: string | null };

function platformOf(ua: string): Platform {
  if (/iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && 'ontouchend' in document)) return 'ios';
  if (/Android/i.test(ua)) return 'android';
  return 'desktop';
}

/**
 * choremaxx.app/r/<code>[?c=<tag>] — a promoter's link.
 *
 * Nobody types anything:
 *  - With the promoter's Apple offer code set, the badge opens Apple's redeem page: the offer is
 *    filled in and Apple tags the subscription, so it's credited automatically.
 *  - The badge also copies this exact link (with its click key). The app offers a one-tap
 *    "Paste" on first launch, which links the household to this click and its tag.
 *  - With the app already installed, the link opens it directly and is credited the same way.
 */
export default function PromoClient({ code, tag }: { code: string; tag: string }) {
  const normalized = useMemo(() => normalizePromoCode(code), [code]);
  const linkTag = useMemo(() => normalizePromoTag(tag), [tag]);
  const [info, setInfo] = useState<Click>({ name: null, click: null, offerCode: null });
  const [platform, setPlatform] = useState<Platform>('ios');

  useEffect(() => {
    setPlatform(platformOf(navigator.userAgent));
    if (!normalized) return;
    try {
      localStorage.setItem('cmx-promo-code', normalized);
    } catch {}
    // The server counts one visit per visitor per day, so reloads don't inflate the count.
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

  const who = info.name ?? 'they';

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
            <div className={styles.badgeCol}>
              <span className={styles.badgeWrap}>
                <a
                  className={styles.badge}
                  href={storeUrl}
                  onClick={goToStore}
                  aria-label={info.offerCode ? 'Get the offer on the App Store' : 'Download ChoreMaxx on the App Store'}
                >
                  <AppleLogo size={30} />
                  <span className={styles.badgeText}>
                    <small>Download on the</small>
                    <b>App Store</b>
                  </span>
                </a>
              </span>
              {info.offerCode ? <span className={styles.offer}>Your invite includes an offer</span> : null}
            </div>
          )}
        </div>

        {normalized ? (
          <section className={`${styles.liquid} ${styles.card} ${styles.t4}`} aria-label="Your invitation">
            {info.name ? (
              <>
                <div className={styles.invite}>
                  <span className={styles.avatar} aria-hidden>{info.name.trim().charAt(0).toUpperCase()}</span>
                  <span>Invited by <b>{info.name}</b></span>
                </div>
                <div className={styles.divider} aria-hidden />
              </>
            ) : null}
            <p className={styles.hint}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <rect x="8" y="3" width="8" height="4" rx="1.5" />
                <path d="M16 5h1.5A1.5 1.5 0 0 1 19 6.5v13A1.5 1.5 0 0 1 17.5 21h-11A1.5 1.5 0 0 1 5 19.5v-13A1.5 1.5 0 0 1 6.5 5H8" />
              </svg>
              <span>When you open ChoreMaxx, tap <b>Paste</b> when it asks who sent you, so {who} get credit.</span>
            </p>
          </section>
        ) : null}
      </main>
    </div>
  );
}
