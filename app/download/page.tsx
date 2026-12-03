import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/PageShell';
import StoreGallery from '@/components/site/StoreGallery';

export const metadata: Metadata = {
  title: 'Download ChoreMaxx for iOS & Android',
  description: 'Get ChoreMaxx on your iPhone or iPad from the App Store. Android is coming soon to Google Play.',
};

const APP_STORE_URL = 'https://apps.apple.com/app/id6796850110';

const included = [
  'One subscription covers the whole household',
  'Invite every family member at no extra cost',
  'Tasks, Plan, Rewards and Poppins, your household assistant',
  'Photo proof for chores',
  'Push notifications',
  'No ads, ever',
];

export default function Download() {
  return (
    <PageShell
      heading="Download ChoreMaxx"
      sub="Live on the App Store for iPhone and iPad. Android is coming soon to Google Play."
    >
      {/* Platform cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
        {/* iOS */}
        <div className="glass-card p-8 flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <div className="glass-tile p-3 w-12 h-12 flex items-center justify-center">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <path d="M15.5 1c-1.2 1.3-2 3-1.8 4.8 1.6.1 3.2-.9 4.2-2.1C19 2.4 19.7.8 19.5-.1c-1.5.1-3 1-4 2.1z" fill="currentColor" />
                <path d="M19.5 7.5c-1.9-2.4-4.6-2.3-5.5-2.3-1.1 0-2.2.3-3.1.6-1.4.5-2.6.5-3.5 0C5.5 4.7 2 5.5.5 9c-1.5 3.5-.3 9.1 2 12 1 1.3 2.3 2.5 4 2.5 1.1 0 1.9-.3 2.7-.6.9-.3 1.7-.5 2.8-.5 1.1 0 1.8.2 2.7.5.8.3 1.6.6 2.7.6 1.7 0 3-1.2 4-2.5 1-1.4 1.5-2.9 1.8-4.5-1.2-.5-3.5-1.9-3.7-5z" fill="currentColor" />
              </svg>
            </div>
            <h2 className="font-bold text-xl" style={{ color: 'var(--tx)' }}>
              iOS
            </h2>
          </div>
          <p className="text-sm" style={{ color: 'var(--txs)' }}>
            iPhone and iPad. Free to download, with 7 days free before your household subscribes.
          </p>
          <div className="flex flex-col gap-3">
            <a
              href={APP_STORE_URL}
              className="btn-primary text-sm text-center"
              rel="noopener noreferrer"
              aria-label="Download ChoreMaxx on the App Store">
              Download on the App Store
            </a>
          </div>
        </div>

        {/* Android */}
        <div className="glass-card p-8 flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <div className="glass-tile p-3 w-12 h-12 flex items-center justify-center">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <path d="M2 16.5A2 2 0 010 14.5v-7A2 2 0 012 5.5h18a2 2 0 012 2v7a2 2 0 01-2 2H2zM5.5 19h11M8 22V19M14 22V19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="7" cy="11" r="1" fill="currentColor" />
                <circle cx="15" cy="11" r="1" fill="currentColor" />
              </svg>
            </div>
            <h2 className="font-bold text-xl" style={{ color: 'var(--tx)' }}>
              Android
            </h2>
          </div>
          <p className="text-sm" style={{ color: 'var(--txs)' }}>
            Android phones and tablets. We&rsquo;re finishing the Android version now.
          </p>
          <div className="flex flex-col gap-3">
            <button disabled className="btn-primary opacity-50 cursor-not-allowed text-sm">
              Google Play — coming soon
            </button>
          </div>
        </div>
      </div>

      {/* The same screenshots as the App Store listing */}
      <section className="mb-12">
        <StoreGallery />
      </section>

      {/* Included features */}
      <div className="glass-card p-8 mb-10">
        <h2 className="font-bold text-xl mb-6" style={{ color: 'var(--tx)' }}>
          What&rsquo;s included
        </h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {included.map((item) => (
            <li
              key={item}
              className="flex items-center gap-3 text-sm"
              style={{ color: 'var(--txs)' }}
            >
              <span
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: '50%',
                  background: 'color-mix(in srgb, var(--p) 18%, transparent)',
                  border: '1px solid color-mix(in srgb, var(--p) 40%, transparent)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  color: 'var(--p)',
                }}
              >
                <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
                  <path
                    d="M1.5 4.5l2 2 4-4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Help link */}
      <p className="text-sm text-center" style={{ color: 'var(--txm)' }}>
        Questions?{' '}
        <Link
          href="/support"
          className="font-medium transition-colors"
          style={{ color: 'var(--p)' }}
        >
          Visit our help center
        </Link>
      </p>
    </PageShell>
  );
}
