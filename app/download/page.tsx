import type { Metadata } from 'next';

import { pageMeta } from '@/lib/seo';

import { AndroidLogo, AppleLogo, AppStoreBadge, Moji } from '@/components/Brand';
import PageHero from '@/components/v3/PageHero';
import Rise from '@/components/v3/Rise';
import ScreenStrip from '@/components/v3/ScreenStrip';

export const metadata: Metadata = pageMeta({
  title: 'Download ChoreMaxx for iPhone & iPad',
  description: 'Get the ChoreMaxx family chore app on the App Store for iPhone and iPad. 7 days free. The Android version is on the way.',
  path: '/download',
});

const APP_STORE_URL = 'https://apps.apple.com/app/id6796850110';

export default function Download() {
  return (
    <div style={{ background: 'var(--bg)', overflowX: 'clip' }}>
      <PageHero crumb={{ name: 'Download', path: '/download' }} kicker="Download" title="Get ChoreMaxx." sub="7 days free. One subscription covers the whole house." mojis={['heartHome', 'sparkles', 'gift', 'star']} />

      <section className="container-page pb-16 grid md:grid-cols-2 gap-5 max-w-4xl mx-auto">
        <Rise from="left">
          <div className="h-full rounded-[32px] p-8 flex flex-col items-center text-center gap-5 inv-panel" style={{ background: 'var(--inv-bg)', boxShadow: '0 8px 0 var(--inv-panel-2)' }}>
            <span className="w-16 h-16 rounded-[20px] flex items-center justify-center" style={{ background: 'var(--inv-panel-2)', color: 'var(--inv-fg)' }}><AppleLogo size={30} /></span>
            <div>
              <h2 className="text-3xl font-extrabold" style={{ color: 'var(--inv-fg)' }}>iPhone & iPad</h2>
              <span className="inline-flex items-center gap-1.5 mt-2 rounded-full px-3 py-1 text-xs font-extrabold" style={{ background: '#2E9E74', color: '#fff' }}>
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" /> Live
              </span>
            </div>
            <AppStoreBadge href={APP_STORE_URL} large />
          </div>
        </Rise>
        <Rise from="right">
          <div className="h-full rounded-[32px] p-8 flex flex-col items-center text-center gap-5" style={{ background: 'linear-gradient(160deg, var(--tint-5), var(--grad-end))', boxShadow: '0 8px 0 var(--bd)', border: '1px solid var(--bd)' }}>
            <span className="w-16 h-16 rounded-[20px] flex items-center justify-center" style={{ background: 'var(--bg)', color: '#2E9E74' }}><AndroidLogo size={30} /></span>
            <div>
              <h2 className="text-3xl font-extrabold" style={{ color: 'var(--tx)' }}>Android</h2>
              <span className="inline-flex items-center gap-1.5 mt-2 rounded-full px-3 py-1 text-xs font-extrabold" style={{ background: 'var(--bg)', color: 'var(--tx)' }}>
                <Moji name="seedling" size={14} /> On the way
              </span>
            </div>
            <div className="w-full max-w-[260px] h-3 rounded-full overflow-hidden" style={{ background: 'var(--bg)' }} aria-hidden>
              <div className="h-full rounded-full sweep-bar" style={{ width: '78%' }} />
            </div>
            <p className="text-sm font-bold" style={{ color: 'var(--txm)' }}>Google Play, soon.</p>
          </div>
        </Rise>
      </section>

      <section className="pb-20 sm:pb-28">
        <ScreenStrip />
      </section>
    </div>
  );
}
