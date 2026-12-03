import type { MetadataRoute } from 'next';

/* Web app manifest — improves mobile install UX and gives search engines an
 * additional canonical signal (name, icons, theme). Next.js serves this at
 * /manifest.webmanifest and auto-injects <link rel="manifest">. Theme/background
 * use the Coral default brand tokens (see app/globals.css). */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'ChoreMaxx: Family Chore App',
    short_name: 'ChoreMaxx',
    description:
      'The family chore app. Assign chores, earn XP and streaks, win the weekly Crown, track allowance and share a grocery list.',
    id: '/',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#FAF0EB',
    theme_color: '#D85A30',
    lang: 'en',
    dir: 'ltr',
    categories: ['lifestyle', 'productivity', 'kids', 'family'],
    icons: [
      { src: '/icon-light-32x32.png', sizes: '32x32', type: 'image/png' },
      {
        src: '/brand/choremaxx-logo-mark.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: '/brand/icons/icon-coral.png',
        sizes: '1024x1024',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/apple-icon.png',
        sizes: '1024x1024',
        type: 'image/png',
        purpose: 'any',
      },
    ],
  };
}
