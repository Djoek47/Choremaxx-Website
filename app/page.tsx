import type { Metadata } from 'next';

import HomeClient from '@/components/home/HomeClient';

export const metadata: Metadata = {
  title: 'ChoreMaxx — Chores, rewards and groceries for the whole family',
  description:
    'Assign chores, track who did them, and make it worth doing. XP, streaks, weekly crowns, rewards, groceries by aisle and Poppins. 7 days free.',
  openGraph: {
    title: 'ChoreMaxx — Everyone knows what’s theirs',
    description: 'Parents assign. Kids complete. XP, streaks, crowns and rewards keep it honest. 7 days free.',
  },
};

export default function Home() {
  return <HomeClient />;
}
