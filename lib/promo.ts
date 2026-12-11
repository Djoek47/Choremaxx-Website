/** Promoter links: choremaxx.app/r/<code>. Clicks are counted in Supabase (promo_record_click). */

/** Public by design (anon role): it can only call promo_record_click, which counts a click. */
export const PROMO_SUPABASE_URL = 'https://dejrbyufotcvcillnneo.supabase.co';
export const PROMO_SUPABASE_KEY = 'sb_publishable_dzj03hfP8bSXobwdsHpDiQ_1TU2Mfre';

/**
 * Apple's provider token (App Store Connect › Analytics › Acquisition › Campaigns, the "pt" in a
 * campaign link). With it, Apple's own analytics also count installs per promoter code. Empty = the
 * link still works, Apple just doesn't split it by campaign.
 */
export const APPLE_PROVIDER_TOKEN = process.env.NEXT_PUBLIC_APPLE_PROVIDER_TOKEN ?? '';

export const APP_STORE_ID = '6796850110';
export const APP_SCHEME_PROMO = 'choremaxx://r';

export function normalizePromoCode(raw: string): string {
  const code = decodeURIComponent(raw || '').trim().toLowerCase();
  return /^[a-z0-9][a-z0-9-]{1,30}$/.test(code) ? code : '';
}

export function normalizePromoTag(raw: string | null | undefined): string {
  const tag = String(raw ?? '').trim().toLowerCase();
  return /^[a-z0-9][a-z0-9-]{0,31}$/.test(tag) ? tag : '';
}

/**
 * Apple's redeem page for the promoter's offer code: opens the App Store with the offer filled in,
 * and every subscription made through it is tagged by Apple (credited automatically).
 */
export function promoRedeemUrl(offerCode: string): string {
  return `https://apps.apple.com/redeem?ctx=offercodes&id=${APP_STORE_ID}&code=${encodeURIComponent(offerCode)}`;
}

/** App Store link tagged with the promoter's code (and link tag) as Apple campaign (ct, max 40). */
export function promoAppStoreUrl(code: string, tag = ''): string {
  const params = new URLSearchParams({ mt: '8' });
  if (code) params.set('ct', (tag ? `${code}-${tag}` : code).slice(0, 40));
  if (APPLE_PROVIDER_TOKEN) params.set('pt', APPLE_PROVIDER_TOKEN);
  return `https://apps.apple.com/app/id${APP_STORE_ID}?${params.toString()}`;
}
