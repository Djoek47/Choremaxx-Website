import type { Metadata, Viewport } from 'next';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';
import './v3.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PaletteProvider from '@/components/theme/PaletteProvider';

const SITE_URL = 'https://www.choremaxx.app';
const APP_STORE_URL = 'https://apps.apple.com/app/id6796850110';

/* Google Search Console ownership. Set GOOGLE_SITE_VERIFICATION in Vercel
 * (Project → Settings → Environment Variables) to the token from the
 * "HTML tag" verification method. Rendered as a durable
 * <meta name="google-site-verification"> so ownership survives redeploys even
 * if the one-off HTML-file method is ever removed. */
const GOOGLE_SITE_VERIFICATION = process.env.GOOGLE_SITE_VERIFICATION?.trim();

/* One of these is picked at random each browsing session (never repeating
 * the palette from the visitor's last visit) and applied via a blocking
 * bootstrap script below, before first paint. Day/night follows
 * prefers-color-scheme. PaletteProvider (client) then hydrates the same values
 * and exposes the palette/appearance controls used by the V2 redesign chrome.
 * See app/globals.css + lib/palettes.ts + lib/palette-runtime.ts. */
const PALETTES = ['sky', 'citrus', 'coral', 'berry'] as const;
const DEFAULT_PALETTE = 'coral';

/* Tab / favicon plates — always the colored icon-{p}.png for palette match. */
const TAB_ICON_DAY = '/brand/icons/icon-coral.png';

export const metadata: Metadata = {
  title: 'ChoreMaxx — The chore app for families with standards',
  description:
    'Assign the work, track who actually did it, and make it worth doing. 150 ready-made chores, XP, streaks and weekly crowns. For families, not roommates.',
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: [{ url: TAB_ICON_DAY, type: 'image/png' }],
    apple: '/apple-icon.png',
  },
  openGraph: {
    title: 'ChoreMaxx — Everyone knows what\'s theirs to do',
    description: 'Parents assign. Kids complete. XP, streaks, crowns and rewards keep it honest. Free for 7 days.',
    url: SITE_URL,
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/og.png`,
        width: 1200,
        height: 630,
        alt: 'ChoreMaxx',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ChoreMaxx — Everyone knows what\'s theirs to do',
    description: 'Parents assign. Kids complete. XP, streaks, crowns and rewards keep it honest. Free for 7 days.',
    images: [`${SITE_URL}/og.png`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
};

/* Picks a session palette + system appearance before first paint so the
 * header/footer logo mark, wordmark, and browser tab icon never flash the
 * wrong colors. New tab/session → new random palette (excluding last visit).
 * Appearance follows prefers-color-scheme and updates live when the OS theme flips.
 * Tab favicon always uses the colored plate icon-{palette}.png (color match only —
 * not day/night). */
/** Sets <html data-platform="ios|android"> before first paint so the store logo
 *  next to "Start free" / the header badge never flickers. No cookie needed: the
 *  user agent is available on every visit. iPadOS reports "Macintosh", hence the
 *  touch check. On computers (no platform), one `data-store-logo` clock drives
 *  every PlatformGlyph so the header and hero stay in sync. */
const PLATFORM_SCRIPT = `(function(){try{var u=navigator.userAgent||'',p='',root=document.documentElement;
if(/Android/i.test(u))p='android';
else if(/iPhone|iPad|iPod/.test(u)||(/Macintosh/.test(u)&&navigator.maxTouchPoints>1))p='ios';
if(p){root.setAttribute('data-platform',p);return;}
if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var half=3500;
function tick(){root.setAttribute('data-store-logo',(Math.floor(Date.now()/half)%2)?'android':'apple');}
tick();
var wait=half-(Date.now()%half);
setTimeout(function(){tick();setInterval(tick,half);},wait);
}catch(e){}})();`;

const PALETTE_BOOTSTRAP_SCRIPT = `(function(){
  var palettes = ${JSON.stringify(PALETTES)};
  var primaries = { sky: '#378ADD', citrus: '#EF9F27', coral: '#D85A30', berry: '#7F77DD' };
  var nightTints = { sky: '#07121F', citrus: '#1A1208', coral: '#1A0C08', berry: '#100A1C' };
  var root = document.documentElement;
  function currentPalette() {
    var p = root.getAttribute('data-palette');
    return (p && palettes.indexOf(p) !== -1) ? p : '${DEFAULT_PALETTE}';
  }
  function setFavicon(palette) {
    /* Browsers cache favicons aggressively (not cookies). Replace the <link>
     * node and cache-bust with ?p= so each palette is a distinct URL. */
    var href = '/brand/icons/icon-' + palette + '.png?p=' + encodeURIComponent(palette);
    var stale = document.querySelectorAll('link[rel="icon"], link[rel="shortcut icon"]');
    for (var i = 0; i < stale.length; i++) {
      stale[i].parentNode && stale[i].parentNode.removeChild(stale[i]);
    }
    var link = document.createElement('link');
    link.id = 'cm-favicon';
    link.rel = 'icon';
    link.type = 'image/png';
    link.href = href;
    document.head.appendChild(link);
  }
  function setThemeColor(color, media) {
    var selector = media
      ? 'meta[name="theme-color"][media="' + media + '"]'
      : 'meta[name="theme-color"]:not([media])';
    var meta = document.querySelector(selector);
    if (!meta && !media) {
      meta = document.createElement('meta');
      meta.name = 'theme-color';
      document.head.appendChild(meta);
    }
    if (meta) meta.setAttribute('content', color);
  }
  function applyBrandChrome() {
    var night = false;
    try {
      night = window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch (e) {}
    var appearance = night ? 'night' : 'day';
    var palette = currentPalette();
    root.setAttribute('data-appearance', appearance);
    root.style.colorScheme = night ? 'dark' : 'light';
    /* Colored tab plate only — berry→purple, sky→blue. Day/night ignored. */
    setFavicon(palette);
    var primary = primaries[palette] || primaries.coral;
    var nightBg = nightTints[palette] || nightTints.coral;
    setThemeColor(primary, '(prefers-color-scheme: light)');
    setThemeColor(nightBg, '(prefers-color-scheme: dark)');
    setThemeColor(night ? nightBg : primary);
  }
  try {
    var current = sessionStorage.getItem('cm-palette');
    if (!current || palettes.indexOf(current) === -1) {
      var last = localStorage.getItem('cm-last-palette');
      var choices = palettes.filter(function (p) { return p !== last; });
      if (choices.length === 0) choices = palettes;
      current = choices[Math.floor(Math.random() * choices.length)];
      sessionStorage.setItem('cm-palette', current);
      localStorage.setItem('cm-last-palette', current);
    }
    root.setAttribute('data-palette', current);
  } catch (e) {
    root.setAttribute('data-palette', '${DEFAULT_PALETTE}');
  }
  applyBrandChrome();
  try {
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    if (mq.addEventListener) {
      mq.addEventListener('change', applyBrandChrome);
    } else if (mq.addListener) {
      mq.addListener(applyBrandChrome);
    }
  } catch (e) {}
})();`;

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#D85A30' },
    { media: '(prefers-color-scheme: dark)', color: '#1A0C08' },
  ],
  userScalable: true,
  colorScheme: 'light dark',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="scroll-smooth"
      data-palette={DEFAULT_PALETTE}
      data-appearance="day"
      style={{ background: 'var(--color-bg)' }}
      suppressHydrationWarning
    >
      <head>
        <link rel="canonical" href={SITE_URL} />
        {/* Google Search Console ownership — rendered on every route (the manual
         * <head> is more reliable than metadata inheritance on the statically
         * prerendered homepage). Token comes from GOOGLE_SITE_VERIFICATION at
         * build time; omitted entirely when unset. */}
        {GOOGLE_SITE_VERIFICATION ? (
          <meta name="google-site-verification" content={GOOGLE_SITE_VERIFICATION} />
        ) : null}
        <link rel="icon" type="image/png" href={TAB_ICON_DAY} />
        <meta name="theme-color" content="#D85A30" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#1A0C08" media="(prefers-color-scheme: dark)" />
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script dangerouslySetInnerHTML={{ __html: PALETTE_BOOTSTRAP_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: PLATFORM_SCRIPT }} />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'ChoreMaxx',
            url: SITE_URL,
            logo: `${SITE_URL}/brand/choremaxx-logo-mark.png`,
            email: 'support@choremaxx.app',
            description: 'The chore app for families with standards',
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'ChoreMaxx',
            url: SITE_URL,
            inLanguage: 'en',
            publisher: { '@type': 'Organization', name: 'ChoreMaxx', url: SITE_URL },
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'MobileApplication',
            name: 'ChoreMaxx',
            operatingSystem: 'iOS',
            applicationCategory: 'LifestyleApplication',
            url: SITE_URL,
            downloadUrl: APP_STORE_URL,
            installUrl: APP_STORE_URL,
            image: `${SITE_URL}/og.png`,
            description:
              'AI organizes chores, shopping, schedules and responsibilities so everyone in the family knows exactly what to do.',
            publisher: { '@type': 'Organization', name: 'ChoreMaxx', url: SITE_URL },
            offers: [
              {
                '@type': 'Offer',
                price: '6.99',
                priceCurrency: 'USD',
                category: 'Monthly subscription',
              },
              {
                '@type': 'Offer',
                price: '49.99',
                priceCurrency: 'USD',
                category: 'Annual subscription',
              },
            ],
          })}
        </script>
      </head>
      <body className="antialiased" style={{ background: 'var(--color-bg)', color: 'var(--color-text-primary)' }}>
        {/* PaletteProvider hydrates the session palette/appearance chosen by the
         * bootstrap script and powers the V2 redesign palette switcher. The
         * global Header/Footer render only on legacy (non-redesign) routes;
         * redesign routes ship their own SiteHeader/SiteFooter. */}
        <PaletteProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </PaletteProvider>
        <Analytics />
      </body>
    </html>
  );
}
