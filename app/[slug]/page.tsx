import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import LandingPage from '@/components/v3/LandingPage';
import { LANDINGS, landingBySlug } from '@/lib/landing';
import { pageMeta } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return LANDINGS.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const l = landingBySlug((await params).slug);
  if (!l) return {};
  return pageMeta({ title: l.metaTitle, description: l.metaDescription, path: `/${l.slug}` });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const l = landingBySlug((await params).slug);
  if (!l) notFound();
  return <LandingPage page={l} />;
}
