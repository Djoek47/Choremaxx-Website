import type { Metadata } from 'next';

/** One source of truth for everything search engines and AI answer engines read. */
export const SITE_URL = 'https://www.choremaxx.app';
export const APP_STORE_URL = 'https://apps.apple.com/app/id6796850110';
export const NAME = 'ChoreMaxx';
export const ALT_NAMES = ['Choremaxx', 'Chore Maxx', 'ChoreMaxx app', 'Choremaxx app'];

/** One sentence that says what the product is. Reused by metadata, JSON-LD, llms.txt and the page. */
export const DEFINITION =
  'ChoreMaxx is a family chore app for iPhone and iPad. Parents assign chores, kids tap Complete to earn XP, and streaks, a weekly Crown, rewards, an allowance tracker, a shared grocery list and an AI assistant called Poppins keep everyone on track.';

export const KEYWORDS = [
  'ChoreMaxx', 'Choremaxx', 'Chore Maxx', 'ChoreMaxx app',
  'family chore app', 'chore app for kids', 'chore chart app', 'kids chore tracker',
  'chore app with rewards', 'allowance tracker for kids', 'family grocery list app',
  'family organizer app', 'household chore app', 'chores and rewards app',
];

export const SCREENSHOTS = ['home', 'tasks', 'rewards', 'rankings', 'groceries', 'shopping', 'trips', 'poppins', 'health', 'inbox'].map(
  (k) => `${SITE_URL}/screens/${k}.webp`
);

export const abs = (path: string) => `${SITE_URL}${path === '/' ? '' : path}`;

export type Faq = { q: string; a: string };

/** The home page and the landing pages share these so every answer says the same thing. */
export const COMMON_FAQ: Faq[] = [
  { q: 'What is ChoreMaxx?', a: DEFINITION },
  { q: 'How much does ChoreMaxx cost?', a: 'ChoreMaxx is free for 7 days, then $6.99 a month or $49.99 a year (40% off monthly). One subscription covers the whole household, billed through Apple.' },
  { q: 'Is there an Android version of ChoreMaxx?', a: 'ChoreMaxx is on the App Store for iPhone and iPad today. The Android version is on the way.' },
  { q: 'Does ChoreMaxx pay my kids an allowance?', a: 'No. ChoreMaxx tracks allowance but never moves money or connects to a bank. You approve the amount and pay it your own way.' },
  { q: 'Can kids use Poppins, the AI assistant?', a: 'No. Poppins is for grown-ups only. Kids see their own chores, XP, rewards and rankings.' },
  { q: 'How do kids join a household?', a: 'A parent sends each child a personal invite link. A household has up to two admins, and everyone else joins as a Sidekick.' },
];

export function faqLd(items: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function breadcrumbLd(trail: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...trail].map((t, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: t.name,
      item: abs(t.path),
    })),
  };
}

/** Site-wide entity graph: who we are, the site, and the app. No review or rating data, because there is none to report. */
export function siteGraph() {
  const org = {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: NAME,
    alternateName: ALT_NAMES,
    url: SITE_URL,
    logo: { '@type': 'ImageObject', url: `${SITE_URL}/brand/choremaxx-logo-mark.png`, width: 512, height: 512 },
    email: 'support@choremaxx.app',
    foundingLocation: { '@type': 'Place', name: 'Montréal, Québec, Canada' },
    sameAs: [APP_STORE_URL],
    contactPoint: [{ '@type': 'ContactPoint', contactType: 'customer support', email: 'support@choremaxx.app', availableLanguage: ['English'] }],
  };
  const site = {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: NAME,
    alternateName: ALT_NAMES,
    url: SITE_URL,
    inLanguage: 'en',
    description: DEFINITION,
    publisher: { '@id': `${SITE_URL}/#organization` },
  };
  const offer = (name: string, price: string, period: 'P1M' | 'P1Y') => ({
    '@type': 'Offer',
    name,
    url: `${SITE_URL}/pricing`,
    price,
    priceCurrency: 'USD',
    availability: 'https://schema.org/InStock',
    priceSpecification: { '@type': 'UnitPriceSpecification', price, priceCurrency: 'USD', billingDuration: period, unitCode: period === 'P1M' ? 'MON' : 'ANN' },
  });
  const app = {
    '@type': ['MobileApplication', 'SoftwareApplication'],
    '@id': `${SITE_URL}/#app`,
    name: NAME,
    alternateName: ALT_NAMES,
    operatingSystem: 'iOS, iPadOS',
    applicationCategory: 'LifestyleApplication',
    applicationSubCategory: 'Family chores and rewards',
    url: SITE_URL,
    downloadUrl: APP_STORE_URL,
    installUrl: APP_STORE_URL,
    image: `${SITE_URL}/og.png`,
    screenshot: SCREENSHOTS,
    description: DEFINITION,
    inLanguage: 'en',
    isAccessibleForFree: false,
    audience: { '@type': 'PeopleAudience', audienceType: 'Families with children' },
    featureList: [
      '150 ready-made chores across 15 categories',
      'Instant XP when a child taps Complete',
      'Streaks, Late Credit, Streak Rescue and Recess',
      'Weekly Crown and Monthly Sovereign rankings',
      'Reward library and allowance tracker (no money moves)',
      'Shared grocery list sorted by aisle and walking order',
      'Smart Trips: one route for the day’s errands',
      'Poppins, an AI assistant for parents',
      'Shared-device profiles for every family member',
    ],
    offers: [offer('Monthly', '6.99', 'P1M'), offer('Yearly', '49.99', 'P1Y')],
    publisher: { '@id': `${SITE_URL}/#organization` },
  };
  return { '@context': 'https://schema.org', '@graph': [org, site, app] };
}

/** Per-page metadata: own title, description, canonical, Open Graph and Twitter. */
export function pageMeta({ title, description, path, noindex = false }: { title: string; description: string; path: string; noindex?: boolean }): Metadata {
  const url = abs(path);
  const full = `${title} | ${NAME}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title: full, description, url, siteName: NAME, locale: 'en_US', type: 'website', images: [{ url: '/og.png', width: 1200, height: 630, alt: full }] },
    twitter: { card: 'summary_large_image', title: full, description, images: ['/og.png'] },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  };
}
