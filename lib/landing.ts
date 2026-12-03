import type { ScreenKey } from '@/lib/screens';
import type { Faq } from '@/lib/seo';

export type Landing = {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  crumb: string;
  kicker: string;
  h1: string;
  sub: string;
  mojis: string[];
  screens: ScreenKey[];
  points: { moji: string; title: string; line: string }[];
  faq: Faq[];
};

export const LANDINGS: Landing[] = [
  {
    slug: 'family-chore-app',
    metaTitle: 'Family Chore App: Chores, XP & Rewards for Kids',
    metaDescription:
      'ChoreMaxx is a family chore app for iPhone and iPad. Assign from 150 ready-made chores, kids tap Complete for instant XP, and a weekly Crown keeps it fun. 7 days free.',
    crumb: 'Family chore app',
    kicker: 'Family chore app',
    h1: 'The chore app the whole family uses.',
    sub: 'Assign. Complete. Earn. Repeat.',
    mojis: ['broom', 'trophy', 'gift', 'star'],
    screens: ['tasks', 'rankings', 'rewards'],
    points: [
      { moji: 'broom', title: '150 ready-made chores', line: 'Tap what you want done. No blank page.' },
      { moji: 'crown', title: 'XP, streaks and a weekly Crown', line: 'Effort shows up in the standings.' },
      { moji: 'gift', title: 'Rewards they want', line: 'Dessert choice, movie night, extra screen time.' },
    ],
    faq: [
      { q: 'How does a family chore app work?', a: 'A parent assigns chores and each child sees their own list. When a child taps Complete in ChoreMaxx, the XP lands instantly, streaks build for daily tasks, and the family can see who is leading the week.' },
      { q: 'How many chores come ready-made in ChoreMaxx?', a: '150, across 15 categories including kitchen, bathroom, laundry, pets, yard, car and homework. You can also create your own.' },
      { q: 'Is ChoreMaxx a good replacement for a paper chore chart?', a: 'Yes. A paper chart cannot keep score. ChoreMaxx gives every task a deadline, awards reduced XP for late work, and tracks streaks for you.' },
    ],
  },
  {
    slug: 'chore-app-for-kids',
    metaTitle: 'Chore App for Kids: XP, Streaks & Rewards',
    metaDescription:
      'A chore app kids actually want to open. ChoreMaxx gives each child their own list, instant XP, streaks and rewards they can request. Works on a shared iPhone or iPad.',
    crumb: 'Chore app for kids',
    kicker: 'Chore app for kids',
    h1: 'A chore app kids want to open.',
    sub: 'Their list. Their XP. Their rewards.',
    mojis: ['ball', 'star', 'sparkles', 'gift'],
    screens: ['tasks', 'rankings', 'inbox'],
    points: [
      { moji: 'broom', title: 'Their own list', line: 'Each kid sees their tasks and the XP on them.' },
      { moji: 'crown', title: 'Somebody wins the week', line: 'The Week’s Crown, with a record anyone can open.' },
      { moji: 'heartHome', title: 'One phone, every kid', line: 'Switch profiles on a shared device in a tap.' },
    ],
    faq: [
      { q: 'What age is ChoreMaxx for?', a: 'ChoreMaxx suits kids old enough to be responsible for something, from about age 5. Younger children can take part with a parent’s help.' },
      { q: 'Do kids need their own phone?', a: 'No. Kids can share a parent’s iPhone or iPad. Each child taps their own profile and sees only their own view.' },
      { q: 'Is ChoreMaxx safe for kids?', a: 'There is no chat or social feed. Parents control who joins, kids never see the AI assistant, and household data is encrypted and never sold.' },
    ],
  },
  {
    slug: 'allowance-tracker-for-kids',
    metaTitle: 'Allowance Tracker for Kids: Chores & Rewards',
    metaDescription:
      'Track allowance and rewards in one place. ChoreMaxx records what kids earn from chores. It never moves money and never touches your bank.',
    crumb: 'Allowance tracker for kids',
    kicker: 'Allowance tracker',
    h1: 'Track allowance. Move no money.',
    sub: 'Approve an amount. ChoreMaxx records it. You pay your way.',
    mojis: ['gem', 'gift', 'star', 'check'],
    screens: ['rewards', 'home', 'tasks'],
    points: [
      { moji: 'gem', title: 'Run it your way', line: 'XP only, allowance only, XP plus rewards, or all of it.' },
      { moji: 'check', title: 'Mark as paid', line: 'Approve it in the app, pay it your own way.' },
      { moji: 'gift', title: 'Rewards on request', line: 'Instant, or approved by you first.' },
    ],
    faq: [
      { q: 'Does ChoreMaxx pay allowance?', a: 'No. ChoreMaxx is not a payment app. It never connects to your bank and no money moves through it.' },
      { q: 'How does allowance tracking work?', a: 'You approve an amount, ChoreMaxx records it, and you mark it as paid when you hand it over.' },
      { q: 'Can I use rewards instead of allowance?', a: 'Yes. You can run XP only, allowance only, XP plus rewards, or all of it. Each reward can grant instantly or need your approval.' },
    ],
  },
  {
    slug: 'family-grocery-list-app',
    metaTitle: 'Family Grocery List App: Sorted by Aisle',
    metaDescription:
      'A shared grocery list that sorts itself. Add an item, ChoreMaxx files it by aisle, then shop in walking order. Smart Trips plans one route for the day’s errands.',
    crumb: 'Family grocery list app',
    kicker: 'Family grocery list app',
    h1: 'A grocery list that sorts itself.',
    sub: 'Type milk. It lands in Dairy & Eggs.',
    mojis: ['cart', 'milk', 'bread', 'carrot'],
    screens: ['groceries', 'shopping', 'trips'],
    points: [
      { moji: 'cart', title: 'One shared list', line: 'Everyone adds. Every item lands in its aisle.' },
      { moji: 'basket', title: 'Shop in walking order', line: 'One lap of the store. Nothing forgotten.' },
      { moji: 'car', title: 'One drive, every errand', line: 'Smart Trips puts the day’s stops into one route.' },
    ],
    faq: [
      { q: 'How does the grocery list sort items?', a: 'When you add an item such as milk, ChoreMaxx files it under the right aisle, like Dairy & Eggs, so you can shop section by section in walking order.' },
      { q: 'Can the whole family use the list?', a: 'Yes. The grocery list belongs to the household, so family members can add items and check them off.' },
      { q: 'What is Smart Trips?', a: 'Smart Trips is part of Plan. It bundles the day’s stops and errands into one route so you make fewer trips.' },
    ],
  },
  {
    slug: 'ai-family-organizer',
    metaTitle: 'AI Family Organizer: Poppins Does the Chore Admin',
    metaDescription:
      'Poppins is the AI assistant inside ChoreMaxx. Parents talk or type and Poppins assigns chores, adds groceries and plans errands. Kids never see it.',
    crumb: 'AI family organizer',
    kicker: 'AI family organizer',
    h1: 'Say it. Poppins does it.',
    sub: 'The AI assistant for grown-ups.',
    mojis: ['poppins', 'sparkles', 'mic', 'star'],
    screens: ['poppins', 'trips', 'home'],
    points: [
      { moji: 'mic', title: 'Talk or type', line: 'Tell Poppins what you want.' },
      { moji: 'car', title: 'Plans the day', line: 'One drive for every errand.' },
      { moji: 'sparkles', title: 'Keeps watch', line: 'A daily summary on Home.' },
    ],
    faq: [
      { q: 'What is Poppins?', a: 'Poppins is the AI assistant built into ChoreMaxx. Parents can ask how the app works or tell it what to do, such as assigning a chore or adding groceries.' },
      { q: 'Can kids use Poppins?', a: 'No. Poppins is for grown-ups only. Kids never see it.' },
      { q: 'How does Poppins pricing work?', a: 'Poppins runs on tokens. A subscription includes 300 a month, and top-up packs of 200, 700 or 2,000 tokens never expire.' },
    ],
  },
  {
    slug: 'household-os',
    metaTitle: 'Family Household App: Chores, Groceries & Trips',
    metaDescription:
      'One app for the whole household: chores, XP and rewards, a shared grocery list, Smart Trips and an AI assistant. ChoreMaxx for iPhone and iPad.',
    crumb: 'Family household app',
    kicker: 'Family household app',
    h1: 'One app for the whole household.',
    sub: 'Chores, groceries and errands, together.',
    mojis: ['home', 'cart', 'broom', 'car'],
    screens: ['home', 'health', 'groceries'],
    points: [
      { moji: 'heartHome', title: 'Today at a glance', line: 'Who’s done, who isn’t, what’s next.' },
      { moji: 'numbers', title: 'Who’s doing the work', line: 'Completion and streaks, by person.' },
      { moji: 'cart', title: 'Groceries and errands', line: 'A list that sorts itself, and one route for the day.' },
    ],
    faq: [
      { q: 'What can I run in ChoreMaxx besides chores?', a: 'Rewards and allowance tracking, a shared grocery list sorted by aisle, Smart Trips for errands, and Poppins, the AI assistant for parents.' },
      { q: 'Is ChoreMaxx for roommates?', a: 'No. ChoreMaxx is built for families: parents and the kids who live with them.' },
    ],
  },
];

export const landingBySlug = (slug: string) => LANDINGS.find((l) => l.slug === slug);
