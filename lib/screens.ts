/**
 * Real app screens, cropped frameless (no bezel, no status bar) so they read the same on iPhone
 * and Android. Hotspots are percentages of the image; each one names the part of the screen
 * it sits on.
 */
export type Hotspot = { x: number; y: number; label: string };
export type ScreenKey =
  | 'home' | 'tasks' | 'rewards' | 'rankings' | 'groceries'
  | 'shopping' | 'trips' | 'poppins' | 'health' | 'inbox';

export type ScreenInfo = {
  key: ScreenKey;
  src: string;
  ratio: number; // width / height
  title: string;
  line: string;
  moji: string;
  tint: string;
  alt: string;
  spots: Hotspot[];
};

const RAW = 720 / 1453;
const STORE = 438 / 883;

export const SCREENS: Record<ScreenKey, ScreenInfo> = {
  home: {
    key: 'home', src: '/screens/home.webp', ratio: RAW, moji: 'heartHome', tint: 'var(--tint-1)',
    title: 'Today, at a glance', line: 'Who’s done, who isn’t, and what’s next.',
    alt: 'ChoreMaxx Home: Poppins briefing and today’s tasks',
    spots: [
      { x: 50, y: 27, label: 'Poppins sums up the day' },
      { x: 42, y: 60, label: 'Household progress' },
      { x: 86, y: 54, label: 'Streak' },
    ],
  },
  tasks: {
    key: 'tasks', src: '/screens/tasks.webp', ratio: STORE, moji: 'broom', tint: 'var(--tint-1)',
    title: 'Everyone’s Got their list', line: 'Each kid sees their tasks and the XP on them.',
    alt: 'ChoreMaxx Tasks: chores and homework, each with XP',
    spots: [
      { x: 50, y: 12, label: 'Chores and homework, apart' },
      { x: 30, y: 25, label: 'XP left today' },
      { x: 83, y: 55, label: 'What it’s worth' },
      { x: 40, y: 59, label: 'Daily, weekly or once' },
    ],
  },
  rewards: {
    key: 'rewards', src: '/screens/rewards.webp', ratio: RAW, moji: 'gift', tint: 'var(--tint-2)',
    title: 'Rewards they want', line: 'Pick from the library or make your own.',
    alt: 'ChoreMaxx Rewards Center: rewards kids can request',
    spots: [
      { x: 50, y: 21, label: 'Rewards · Allowance · Rankings' },
      { x: 35, y: 44, label: 'Hold to request' },
      { x: 50, y: 80, label: 'Mint your own' },
    ],
  },
  rankings: {
    key: 'rankings', src: '/screens/rankings.webp', ratio: STORE, moji: 'crown', tint: 'var(--tint-2)',
    title: 'Gain XP, Win the week', line: 'The Week’s Crown, the Monthly Sovereign, and a record.',
    alt: 'ChoreMaxx Rankings: The Week’s Crown leaderboard',
    spots: [
      { x: 27, y: 38, label: 'The Week’s Crown' },
      { x: 50, y: 51, label: 'Live XP standings' },
      { x: 50, y: 74, label: 'Achievements' },
    ],
  },
  groceries: {
    key: 'groceries', src: '/screens/groceries.webp', ratio: STORE, moji: 'cart', tint: 'var(--tint-5)',
    title: 'Smart Shopping list', line: 'Type “milk.” It lands in Dairy & Eggs.',
    alt: 'ChoreMaxx Groceries: a shared list, sorted by aisle',
    spots: [
      { x: 40, y: 19, label: 'Add anything' },
      { x: 50, y: 31, label: 'Start shopping' },
      { x: 32, y: 45, label: 'Filed by aisle' },
    ],
  },
  shopping: {
    key: 'shopping', src: '/screens/shopping.webp', ratio: RAW, moji: 'basket', tint: 'var(--tint-5)',
    title: 'Shop in walking order', line: 'One lap of the store. Nothing forgotten.',
    alt: 'ChoreMaxx Shopping: the list in walking order',
    spots: [
      { x: 88, y: 17, label: 'Items left' },
      { x: 25, y: 30, label: 'Grouped by aisle' },
      { x: 86, y: 91, label: 'Add on the go' },
    ],
  },
  trips: {
    key: 'trips', src: '/screens/trips.webp', ratio: RAW, moji: 'car', tint: 'var(--tint-3)',
    title: 'Schedule your Errands Poppins AI Assistance', line: 'Poppins puts the day’s stops into one route.',
    alt: 'ChoreMaxx Smart Trips: plan the day’s errands in one drive',
    spots: [
      { x: 50, y: 12, label: 'Calendar & itineraries' },
      { x: 50, y: 47, label: 'Plan my day' },
      { x: 50, y: 66, label: 'Pick · order · go' },
    ],
  },
  poppins: {
    key: 'poppins', src: '/screens/poppins.webp', ratio: RAW, moji: 'poppins', tint: 'var(--tint-4)',
    title: 'Talk or type', line: 'Tell Poppins what you want. It does it.',
    alt: 'Poppins: tap the mic to talk, or type',
    spots: [
      { x: 50, y: 39, label: 'Poppins listens' },
      { x: 50, y: 66, label: 'Tap to speak' },
      { x: 50, y: 79, label: 'Base or Max' },
      { x: 83, y: 11, label: 'Tokens left' },
    ],
  },
  health: {
    key: 'health', src: '/screens/health.webp', ratio: STORE, moji: 'numbers', tint: 'var(--tint-3)',
    title: 'Who’s doing the work', line: 'Completion, streaks and open tasks, by person.',
    alt: 'ChoreMaxx Household Health: completion, streaks and task breakdown',
    spots: [
      { x: 23, y: 26, label: 'Completion' },
      { x: 66, y: 26, label: 'Streak' },
      { x: 50, y: 47, label: 'Day · week · month' },
      { x: 25, y: 67, label: 'Tasks a day' },
    ],
  },
  inbox: {
    key: 'inbox', src: '/screens/inbox.webp', ratio: STORE, moji: 'home', tint: 'var(--tint-4)',
    title: 'One phone, every kid', line: 'Switch profiles on a shared device in a tap.',
    alt: 'ChoreMaxx shared device: each family member’s own view',
    spots: [
      { x: 25, y: 48, label: 'Tap a profile' },
      { x: 50, y: 32, label: 'Household nudges' },
      { x: 50, y: 83, label: 'History log' },
    ],
  },
};

export const ALL_SCREENS = Object.values(SCREENS);
