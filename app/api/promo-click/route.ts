import { NextResponse } from 'next/server';

import { PROMO_SUPABASE_KEY, PROMO_SUPABASE_URL, normalizePromoCode } from '@/lib/promo';

export const runtime = 'nodejs';

/** Counts one visit of choremaxx.app/r/<code> and returns who the promoter is. */
export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as { code?: string; platform?: string; referrer?: string };
  const code = normalizePromoCode(String(body.code ?? ''));
  if (!code) return NextResponse.json({ ok: false }, { status: 400 });

  const platform = ['ios', 'android', 'desktop'].includes(String(body.platform)) ? String(body.platform) : 'other';
  const country = req.headers.get('x-vercel-ip-country') ?? null;
  let referrer: string | null = null;
  try {
    referrer = body.referrer ? new URL(String(body.referrer)).hostname : null;
  } catch {
    referrer = null;
  }

  try {
    const res = await fetch(`${PROMO_SUPABASE_URL}/rest/v1/rpc/promo_record_click`, {
      method: 'POST',
      headers: {
        apikey: PROMO_SUPABASE_KEY,
        Authorization: `Bearer ${PROMO_SUPABASE_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ p_code: code, p_platform: platform, p_country: country, p_referrer: referrer }),
      cache: 'no-store',
    });
    const data = (await res.json().catch(() => null)) as { ok?: boolean; code?: string; name?: string } | null;
    if (!res.ok || !data?.ok) return NextResponse.json({ ok: false });
    return NextResponse.json({ ok: true, code: data.code, name: data.name });
  } catch {
    return NextResponse.json({ ok: false });
  }
}
