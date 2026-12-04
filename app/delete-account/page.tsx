import type { Metadata } from 'next';

import { Moji } from '@/components/Brand';
import JsonLd from '@/components/seo/JsonLd';
import DeleteRequest from '@/components/v3/DeleteRequest';
import PageHero from '@/components/v3/PageHero';
import Rise from '@/components/v3/Rise';
import { breadcrumbLd, pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Delete Your ChoreMaxx Account',
  description: 'Delete your ChoreMaxx account and data in the app, or send a request here and keep a copy of your data. What is deleted, and what is kept.',
  path: '/delete-account',
});

const IN_APP = ['Open ChoreMaxx and sign in', 'Go to Settings', 'Tap Delete account', 'Confirm. It’s deleted right away'];

const DELETED = [
  ['mic', 'Your profile', 'Email, display name and avatar.'],
  ['heartHome', 'Your sign-in', 'And your link to the household.'],
  ['sparkles', 'Your settings', 'Push notification tokens and personal settings.'],
];
const KEPT = [
  ['home', 'Shared household content', 'Tasks, groceries and rewards can stay for the other members until the household’s owner deletes it.'],
  ['gem', 'Purchase and legal records', 'Held by Apple or Google, and what tax or law requires us to keep, for as long as the law says.'],
  ['calendar', 'Backups', 'Overwritten within 30 days.'],
];

export default function DeleteAccountPage() {
  return (
    <div style={{ background: 'var(--bg)', overflowX: 'clip' }}>
      <JsonLd data={breadcrumbLd([{ name: 'Delete account', path: '/delete-account' }])} />
      <PageHero kicker="Your data, your call" title="Delete your ChoreMaxx account." sub="Do it in the app, or send us a request here. You can keep a copy of your data first." mojis={['seedling', 'book', 'check', 'heartHome']} />

      <div className="container-page pb-20 sm:pb-28 flex flex-col gap-14 sm:gap-20">
        {/* Fastest: in the app */}
        <Rise>
          <div className="rounded-[28px] p-6 sm:p-8 grid lg:grid-cols-[auto_1fr] gap-6 items-center" style={{ background: 'linear-gradient(160deg, var(--tint-5), var(--grad-end))', border: '1px solid var(--bd)', boxShadow: '0 5px 0 var(--bd)' }}>
            <div>
              <p className="eyebrow mb-2">Fastest</p>
              <h2 style={{ fontSize: 'clamp(1.4rem, 2.6vw, 1.9rem)' }}>Delete it in the app</h2>
            </div>
            <ol className="grid sm:grid-cols-2 xl:grid-cols-4 gap-3">
              {IN_APP.map((t, i) => (
                <li key={t} className="flex items-center gap-3 rounded-[18px] px-4 py-3" style={{ background: 'var(--bg)', border: '1px solid var(--bd)' }}>
                  <span className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-extrabold text-white flex-shrink-0" style={{ background: 'var(--p)' }}>{i + 1}</span>
                  <span className="text-sm font-bold" style={{ color: 'var(--tx)' }}>{t}</span>
                </li>
              ))}
            </ol>
          </div>
        </Rise>

        {/* The request tool */}
        <section aria-labelledby="req-title" className="max-w-3xl w-full mx-auto">
          <Rise className="text-center mb-8">
            <p className="eyebrow mb-2">Can’t open the app?</p>
            <h2 id="req-title" className="text-balance">Send us a request instead.</h2>
          </Rise>
          <Rise from="pop"><DeleteRequest /></Rise>
          <p className="text-center text-sm font-semibold mt-5" style={{ color: 'var(--txm)' }}>
            Prefer email? Write to <a href="mailto:privacy@choremaxx.app" style={{ color: 'var(--p)' }}>privacy@choremaxx.app</a> from the address on your account with the subject “Delete my account”.
            We check every request and finish within 30 days.
          </p>
        </section>

        {/* Deleted vs kept */}
        <section aria-label="What happens to your data" className="grid md:grid-cols-2 gap-5">
          {[
            { title: 'What is deleted', tone: 'var(--tint-1)', rows: DELETED },
            { title: 'What is kept', tone: 'var(--tint-3)', rows: KEPT },
          ].map((c, ci) => (
            <Rise key={c.title} from={ci ? 'right' : 'left'}>
              <div className="h-full rounded-[28px] p-6 sm:p-7 flex flex-col gap-4" style={{ background: c.tone, boxShadow: '0 5px 0 var(--bd)' }}>
                <h2 style={{ fontSize: 'clamp(1.3rem, 2.4vw, 1.7rem)', color: 'var(--ink-deep)' }}>{c.title}</h2>
                <ul className="flex flex-col gap-3">
                  {c.rows.map(([m, t, d]) => (
                    <li key={t} className="flex items-start gap-3 rounded-[18px] p-3.5" style={{ background: 'var(--bg)' }}>
                      <span className="w-10 h-10 rounded-[13px] flex items-center justify-center flex-shrink-0" style={{ background: 'var(--bgs)' }}><Moji name={m} size={24} /></span>
                      <span>
                        <span className="block text-sm font-extrabold" style={{ color: 'var(--tx)' }}>{t}</span>
                        <span className="block text-sm mt-0.5" style={{ color: 'var(--txm)' }}>{d}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Rise>
          ))}
        </section>

        <Rise className="max-w-3xl mx-auto text-center flex flex-col gap-3">
          <h2 style={{ fontSize: 'clamp(1.3rem, 2.4vw, 1.7rem)' }}>Just want some data gone?</h2>
          <p className="text-base font-semibold" style={{ color: 'var(--txm)' }}>
            Parents and admins can remove a child’s profile, tasks and proof photos in the app. For anything else, email{' '}
            <a href="mailto:privacy@choremaxx.app" style={{ color: 'var(--p)' }}>privacy@choremaxx.app</a>.
          </p>
          <p className="text-sm" style={{ color: 'var(--txm)' }}>ChoreMaxx is made by Mytikas 73 Inc.</p>
        </Rise>
      </div>
    </div>
  );
}
