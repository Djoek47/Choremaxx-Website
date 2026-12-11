/* Development-only sample data, loaded by `?demo` when running `vite` locally.
 * It is imported behind `import.meta.env.DEV`, so production builds never contain it. */
const day = 864e5;
const ago = (d: number, h = 0) => new Date(Date.now() - d * day - h * 36e5).toISOString();
const ahead = (d: number) => new Date(Date.now() + d * day).toISOString();

type Row = Record<string, unknown>;
export function demoData() {
  const hh = (code: string, name: string, status: string, platform: string | null, plan: 'monthly' | 'yearly' | null, left: number | null, o: Row = {}): Row => ({
    code, household_name: name, status, platform,
    product_id: plan ? `app.choremaxx.household.premium.${plan}v` : null,
    in_trial: status === 'trial', expires_at: left === null ? null : ahead(left), will_renew: status === 'cancel' ? false : status === 'never' ? null : true,
    environment: 'Production', days_left: left, members: 4, shared_devices: 0, bought_actions: 0, spent_bought_actions: 0,
    actions_this_month: 12, last_active: ago(0, 3), created_at: ago(40), ...o,
  });
  const households = [
    hh('HH-4F7K', 'The Tremblay Family', 'paid', 'ios', 'yearly', 212, { members: 5, shared_devices: 1, bought_actions: 700, spent_bought_actions: 310, actions_this_month: 64 }),
    hh('HH-9B2M', 'The Okafor House', 'paid', 'android', 'monthly', 19, { members: 4, bought_actions: 200, spent_bought_actions: 40, actions_this_month: 31 }),
    hh('HH-2D8Q', 'The Rossi Crew', 'trial', 'android', 'yearly', 5, { members: 3, created_at: ago(2), last_active: ago(0, 1) }),
    hh('HH-7X3C', 'The Nguyen Home', 'trial', 'ios', 'monthly', 2, { members: 4, created_at: ago(5) }),
    hh('HH-6A1R', 'The Martin Family', 'cancel', 'ios', 'monthly', 6, { members: 3, last_active: ago(3) }),
    hh('HH-3K9T', 'The Haddad House', 'paid', 'ios', 'monthly', 11, { members: 6, shared_devices: 2, bought_actions: 2000, spent_bought_actions: 1500, actions_this_month: 120 }),
    hh('HH-8P4W', 'The Singh Family', 'trial', 'app', null, 4, { members: 2, created_at: ago(3) }),
    hh('HH-1L6N', 'The Dubois Home', 'lapsed', 'android', 'monthly', -22, { members: 3, last_active: ago(30) }),
    hh('HH-5H2Z', 'The Walker Crew', 'never', null, null, null, { members: 1, actions_this_month: 0, last_active: ago(9) }),
    hh('HH-0Q7V', 'The Silva House', 'paid', 'android', 'yearly', 301, { members: 5, actions_this_month: 18 }),
  ];
  const user = (code: string, name: string, role: string, hhCode: string, st: string, extra: Row = {}): Row => ({
    user_code: code, display_name: name, email: `${name.toLowerCase().replace(/\W+/g, '.')}@example.com`, role, member_status: 'active',
    household_code: hhCode, household_status: st, joined_at: ago(30), last_seen_at: ago(0, 5), last_sign_in_at: ago(1), xp: 1200, streak: 6, tickets: 0, errors_30d: 0, ...extra,
  });
  const users = [
    user('US-1A', 'Claire Tremblay', 'owner', 'HH-4F7K', 'paid'), user('US-2B', 'Marc Tremblay', 'admin', 'HH-4F7K', 'paid', { tickets: 1 }),
    user('US-3C', 'Ada Okafor', 'owner', 'HH-9B2M', 'paid', { errors_30d: 2, tickets: 2 }), user('US-4D', 'Luca Rossi', 'owner', 'HH-2D8Q', 'trial'),
    user('US-5E', 'Mai Nguyen', 'owner', 'HH-7X3C', 'trial'), user('US-6F', 'Sam Martin', 'owner', 'HH-6A1R', 'cancel', { tickets: 1 }),
    user('US-7G', 'Layla Haddad', 'owner', 'HH-3K9T', 'paid'), user('US-8H', 'Priya Singh', 'owner', 'HH-8P4W', 'trial'),
    user('US-9I', 'Julie Dubois', 'owner', 'HH-1L6N', 'lapsed'), user('US-0J', 'Rui Silva', 'owner', 'HH-0Q7V', 'paid'),
  ];
  const t = (n: number, code: string, subject: string, body: string, platform: string | null, o: Row = {}): Row => ({
    id: `t${n}`, ref: `CMX-${4800 + n}`, received_at: ago(0, n * 4), via: 'app', status: n === 1 ? 'new' : 'open', category: 'Billing', subject, body,
    from_name: 'Customer', from_email: 'customer@example.com', household_id: `id-${code}`, household_code: code, member_role: 'owner',
    app_version: '1.3.0', device: null, error_count: 0, error_log: null,
    meta: platform ? { platform, platformVersion: platform === 'android' ? '15' : '18.2', build: platform === 'android' ? 142 : 133 } : {}, section: 'support', ...o,
  });
  const tickets = [
    t(1, 'HH-9B2M', 'How do I cancel my subscription?', 'Hi, I bought on my Pixel and want to stop renewing before the next charge. Where do I go?', 'android'),
    t(2, 'HH-4F7K', 'Charged twice this month', 'I see two charges on my receipt for the yearly plan.', 'ios', { category: 'Billing' }),
    t(3, 'HH-6A1R', 'Poppins ran out of tokens', 'I bought a pack and the meter still says empty.', 'ios', { category: 'Credits', section: 'credits' }),
    t(4, 'HH-2D8Q', 'Kids cannot see their tasks', 'Everyone joined but the kids see an empty list.', 'android', { category: 'Bug' }),
    t(5, 'HH-3K9T', 'Switching profiles on the tablet', 'Is there a faster way to switch between kids?', null, { via: 'email', status: 'waiting', device: 'iPad (6th gen)' }),
  ];
  const errors = [
    { fingerprint: 'a', title: 'sync-entitlement: google_play_not_configured', source: 'billing', category: 'billing', section: 'credits', total: 14, households: 3, last_at: ago(0, 2), per_day: [0, 0, 1, 0, 2, 3, 2, 4, 2], tickets: ['CMX-4801'] },
    { fingerprint: 'b', title: 'Realtime channel closed unexpectedly', source: 'sync', category: 'network', section: 'errors', total: 31, households: 9, last_at: ago(0, 6), per_day: [2, 3, 5, 2, 4, 3, 6, 4, 2], tickets: [] },
  ];
  const packs = [
    { month: ago(0).slice(0, 7) + '-01', pack: 'small', packs: 6, actions: 1200 }, { month: ago(0).slice(0, 7) + '-01', pack: 'medium', packs: 4, actions: 2800 },
    { month: ago(0).slice(0, 7) + '-01', pack: 'large', packs: 1, actions: 2000 },
  ];
  const mix = [{ act_kind: 'assign', acts: 120, actions: 320 }, { act_kind: 'speak', acts: 40, actions: 900 }, { act_kind: 'trip', acts: 30, actions: 210 }];
  const deletion = [{ reason: 'Switching to another app', n: 3 }, { reason: 'Too expensive', n: 2 }];
  const promoters = [{
    id: 'p1', code: 'crazyfamcrew', name: 'crazyfamcrew', contact: 'Instagram @crazyfamcrew', apple_offer_code: null, notes: 'First promoter (paid influencer).', active: true, created_at: ago(1),
    clicks: 148, clicks_7d: 148, joined: 9, trials: 7, subscribers: 3, renewals: 0, credit_packs: 2, refunds: 0, revenue: 66.96, via_offer_code: 1,
    by_source: { link: 2, paste: 3, picker: 3, apple_offer_code: 1 },
    by_campaign: [{ campaign: 'story', clicks: 96, joined: 5, paying: 2, revenue: 56.97, cost: 150 }, { campaign: 'bio', clicks: 41, joined: 2, paying: 1, revenue: 9.99, cost: 0 }, { campaign: '', clicks: 11, joined: 2, paying: 0, revenue: 0, cost: 0 }],
    cost: 300, costs: [{ id: 1, campaign: 'story', amount: 150, currency: 'USD', spent_on: '2026-12-10', note: 'Story post' }, { id: 2, campaign: null, amount: 150, currency: 'USD', spent_on: '2026-12-01', note: 'December deal' }],
    recent: [
      { level: 'credits', product: 'medium', amount: 4.99, currency: 'USD', environment: 'Production', at: ago(0, 2), household_code: 'HH-7X3C' },
      { level: 'subscribed', product: 'app.choremaxx.household.premium.yearlyv', amount: 49.99, currency: 'USD', environment: 'Production', at: ago(0, 5), household_code: 'HH-4F7K' },
      { level: 'trial', product: null, amount: null, currency: null, environment: null, at: ago(1), household_code: 'HH-2D8Q' },
      { level: 'joined', product: null, amount: null, currency: null, environment: null, at: ago(1, 2), household_code: 'HH-2D8Q' },
    ],
    per_day: Array.from({ length: 14 }, (_, i) => ({ day: new Date(Date.now() - (13 - i) * day).toISOString().slice(0, 10), clicks: i < 12 ? 0 : i === 12 ? 61 : 87, joined: i < 12 ? 0 : 4 })),
  }];
  return { households, users, tickets, replies: [], errors, packs, mix, deletion, promoters };
}
