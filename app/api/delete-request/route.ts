import { NextResponse } from 'next/server';

import { contactFrom, contactInbox, getResendClient } from '@/lib/resend';

export const runtime = 'nodejs';

const SCOPES = { account: 'Delete my account only', household: 'Delete my account AND the whole household (I am the owner)' } as const;
const PLATFORMS = { ios: 'iPhone / iPad (Apple)', android: 'Android (Google Play)', unsure: 'Not sure / no subscription' } as const;
const REASONS = {
  not_using: 'I don’t use it enough',
  too_expensive: 'Too expensive',
  privacy: 'Privacy concerns',
  switching: 'Switching to another app',
  other: 'Something else',
} as const;

type Body = {
  scope?: string;
  copy?: boolean;
  name?: string;
  email?: string;
  platform?: string;
  reason?: string;
  note?: string;
  confirm?: boolean;
  /** Honeypot: must stay empty. */
  company?: string;
};

const isKey = <T extends object>(o: T, v: unknown): v is keyof T => typeof v === 'string' && v in o;
const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const esc = (v: string) => v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* Best-effort throttle (per server instance): enough to blunt a script, not a substitute for a real limiter. */
const hits = new Map<string, number[]>();
function limited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 3_600_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }

  if (body.company && String(body.company).trim()) return NextResponse.json({ ok: true, ref: 'DEL-0000' });

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (limited(ip)) return NextResponse.json({ error: 'Too many requests. Please try again later, or email privacy@choremaxx.app.' }, { status: 429 });

  const name = String(body.name ?? '').trim().slice(0, 80);
  const email = String(body.email ?? '').trim().slice(0, 160);
  const note = String(body.note ?? '').trim().slice(0, 2000);
  if (!name || !email) return NextResponse.json({ error: 'Name and account email are required.' }, { status: 400 });
  if (!isEmail(email)) return NextResponse.json({ error: 'Enter a valid email address.' }, { status: 400 });
  if (!isKey(SCOPES, body.scope)) return NextResponse.json({ error: 'Choose what to delete.' }, { status: 400 });
  if (body.confirm !== true) return NextResponse.json({ error: 'Please confirm you understand this can’t be undone.' }, { status: 400 });
  const platform = isKey(PLATFORMS, body.platform) ? body.platform : 'unsure';
  const reason = isKey(REASONS, body.reason) ? REASONS[body.reason] : null;
  const wantsCopy = body.copy === true;

  const resend = getResendClient();
  if (!resend) return NextResponse.json({ error: 'Email is not set up yet. Please email privacy@choremaxx.app.' }, { status: 503 });

  // Time-based so two requests never share a reference (4 random digits collided within a few hundred).
  const ref = `DEL-${Date.now().toString(36).slice(-5).toUpperCase()}${Math.floor(Math.random() * 36).toString(36).toUpperCase()}`;
  const scope = SCOPES[body.scope];
  const lines = [
    `Account deletion request from the ChoreMaxx website (${ref})`,
    '',
    `Name: ${name}`,
    `Account email: ${email}`,
    `Scope: ${scope}`,
    `Wants a copy of their data first: ${wantsCopy ? 'YES, send it before deleting anything' : 'No'}`,
    `Subscription store: ${PLATFORMS[platform]}`,
    `Reason: ${reason ?? '(not given)'}`,
    note ? `\nNote:\n${note}` : '',
    '',
    'Verify by replying to the account email above. Nothing is deleted until they reply. Target: within 30 days.',
  ];

  const row = (k: string, v: string) => `<tr><td style="padding:4px 14px 4px 0;color:#8B8AA0;white-space:nowrap">${k}</td><td style="padding:4px 0"><strong>${esc(v)}</strong></td></tr>`;
  const html = `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;color:#0F0E17;line-height:1.5;">
      <p style="margin:0 0 8px;font-size:13px;letter-spacing:.04em;text-transform:uppercase;color:#C2372B;">Account deletion request · ${ref}</p>
      <table style="border-collapse:collapse;font-size:14px">
        ${row('Name', name)}${row('Account email', email)}${row('Scope', scope)}
        ${row('Data copy first', wantsCopy ? 'YES, send before deleting' : 'No')}${row('Store', PLATFORMS[platform])}${row('Reason', reason ?? '(not given)')}
      </table>
      ${note ? `<p style="margin:16px 0 0;white-space:pre-wrap">${esc(note)}</p>` : ''}
      <p style="margin:20px 0 0;font-size:13px;color:#5A6E82">Verify by replying to the account email. Nothing is deleted until they reply. Target: within 30 days.</p>
    </div>`;

  const { error } = await resend.emails.send({
    from: contactFrom(),
    to: [contactInbox()],
    replyTo: email,
    subject: `Delete request ${ref}${wantsCopy ? ' (+data copy)' : ''}: ${scope.startsWith('Delete my account AND') ? 'account + household' : 'account'}`,
    text: lines.join('\n'),
    html,
  });
  if (error) {
    console.error('delete-request/resend', error);
    return NextResponse.json({ error: 'Could not send right now. Please email privacy@choremaxx.app.' }, { status: 502 });
  }
  return NextResponse.json({ ok: true, ref });
}
