import type { Metadata } from 'next';

import PromoClient from './PromoClient';

export const metadata: Metadata = {
  title: 'Get Choremaxx',
  description: 'Make chores the game of the house. Get Choremaxx on the App Store.',
  robots: { index: false, follow: false },
};

export default async function PromoPage({
  params,
  searchParams,
}: {
  params: Promise<{ code: string }>;
  searchParams: Promise<{ c?: string | string[] }>;
}) {
  const { code } = await params;
  const { c } = await searchParams;
  return <PromoClient code={code || ''} tag={Array.isArray(c) ? c[0] ?? '' : c ?? ''} />;
}
