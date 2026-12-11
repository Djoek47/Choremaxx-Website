import type { Metadata } from 'next';

import PromoClient from './PromoClient';

export const metadata: Metadata = {
  title: 'Get Choremaxx',
  description: 'Make chores the game of the house. Get Choremaxx on the App Store.',
  robots: { index: false, follow: false },
};

export default async function PromoPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  return <PromoClient code={code || ''} />;
}
