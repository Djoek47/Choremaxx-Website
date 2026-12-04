import type { MetadataRoute } from 'next';

import { LANDINGS } from '@/lib/landing';
import { SITE_URL } from '@/lib/seo';

/* Fixed dates, bumped when a page's content really changes. A date that changes on every
 * build tells crawlers nothing and teaches them to ignore the field. */
const REVAMP = new Date('2026-12-04');
const LEGAL = new Date('2026-08-10');

type Entry = { path: string; priority: number; freq: 'weekly' | 'monthly' | 'yearly'; at?: Date; images?: string[] };

const shots = (...k: string[]) => k.map((x) => `${SITE_URL}/screens/${x}.webp`);

const ENTRIES: Entry[] = [
  { path: '', priority: 1, freq: 'weekly', images: shots('home', 'tasks', 'rewards', 'poppins') },
  { path: '/download', priority: 0.95, freq: 'weekly' },
  { path: '/features', priority: 0.9, freq: 'monthly', images: shots('tasks', 'rankings', 'groceries', 'trips', 'health', 'inbox') },
  { path: '/pricing', priority: 0.9, freq: 'monthly' },
  { path: '/how-it-works', priority: 0.9, freq: 'monthly', images: shots('inbox', 'tasks', 'rankings', 'rewards') },
  ...LANDINGS.map((l): Entry => ({ path: `/${l.slug}`, priority: 0.85, freq: 'monthly', images: l.screens.map((s) => `${SITE_URL}/screens/${s}.webp`) })),
  { path: '/kids', priority: 0.7, freq: 'monthly' },
  { path: '/about', priority: 0.6, freq: 'monthly' },
  { path: '/support', priority: 0.6, freq: 'monthly' },
  { path: '/contact', priority: 0.4, freq: 'yearly' },
  { path: '/suggest', priority: 0.3, freq: 'yearly' },
  { path: '/privacy', priority: 0.3, freq: 'yearly', at: LEGAL },
  { path: '/terms', priority: 0.3, freq: 'yearly', at: LEGAL },
  { path: '/delete-account', priority: 0.3, freq: 'yearly', at: new Date('2026-12-04') },
  { path: '/cookies', priority: 0.2, freq: 'yearly', at: LEGAL },
  { path: '/copyright', priority: 0.2, freq: 'yearly', at: LEGAL },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ENTRIES.map((e) => ({
    url: `${SITE_URL}${e.path}`,
    lastModified: e.at ?? REVAMP,
    changeFrequency: e.freq,
    priority: e.priority,
    ...(e.images ? { images: e.images } : {}),
  }));
}
