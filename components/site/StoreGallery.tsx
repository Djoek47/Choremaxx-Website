/** The App Store screenshots, as a swipeable strip. Same images as the store listing. */
const SHOTS = [
  ['01-game', 'Make chores the game of the house'],
  ['02-ownership', 'Everyone knows exactly what’s theirs'],
  ['03-switch', 'Switch kids instantly on a shared device'],
  ['04-health', 'See who’s actually doing the work'],
  ['05-motivation', 'Chores they’ll fight to finish'],
  ['06-rewards', 'Turn chores into real rewards'],
  ['07-poppins', 'Poppins keeps the house in step'],
  ['08-groceries', 'A shared list that sorts itself'],
  ['09-shopping', 'Shop in walking order'],
  ['10-trips', 'One drive, every errand'],
] as const;

export default function StoreGallery({ width = 220 }: { width?: number }) {
  return (
    <div
      role="region"
      aria-label="App screenshots"
      tabIndex={0}
      className="flex gap-4 overflow-x-auto pb-4"
      style={{ scrollSnapType: 'x mandatory', WebkitOverflowScrolling: 'touch' }}>
      {SHOTS.map(([file, alt]) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={file}
          src={`/screenshots/store/${file}.webp`}
          alt={alt}
          width={600}
          height={1304}
          loading="lazy"
          decoding="async"
          style={{ width, height: 'auto', flexShrink: 0, borderRadius: 22, scrollSnapAlign: 'start', boxShadow: 'var(--shadow)' }}
        />
      ))}
    </div>
  );
}
