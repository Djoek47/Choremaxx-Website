import Link from 'next/link';

import { Moji, PlatformGlyph } from '@/components/Brand';
import JsonLd from '@/components/seo/JsonLd';
import PageHero from '@/components/v3/PageHero';
import Rise from '@/components/v3/Rise';
import { Screen } from '@/components/v3/Screen';
import { LANDINGS, type Landing } from '@/lib/landing';
import { breadcrumbLd, faqLd } from '@/lib/seo';
import { SCREENS } from '@/lib/screens';

/** Search-intent page: one headline, three screens that explain it, short answers, links onward. */
export default function LandingPage({ page }: { page: Landing }) {
  const others = LANDINGS.filter((l) => l.slug !== page.slug);
  return (
    <div style={{ background: 'var(--bg)', overflowX: 'clip' }}>
      <JsonLd data={breadcrumbLd([{ name: page.crumb, path: `/${page.slug}` }])} />
      <JsonLd data={faqLd(page.faq)} />

      <PageHero kicker={page.kicker} title={page.h1} sub={page.sub} mojis={page.mojis}>
        <Link href="/download" className="btn-primary"><PlatformGlyph size={18} />Start 7 days free</Link>
      </PageHero>

      <section className="container-page pb-16 sm:pb-24 flex flex-col gap-16 sm:gap-24">
        {page.points.map((p, i) => {
          const key = page.screens[i];
          const flip = i % 2 === 1;
          return (
            <div key={p.title} className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
              <Rise from={flip ? 'right' : 'left'} className={`flex flex-col gap-3 ${flip ? 'md:order-2' : ''}`}>
                <span className="w-16 h-16 rounded-[20px] flex items-center justify-center wiggle" style={{ background: SCREENS[key].tint }}><Moji name={p.moji} size={38} /></span>
                <h2 className="text-balance" style={{ fontSize: 'clamp(1.7rem, 3.2vw, 2.5rem)' }}>{p.title}</h2>
                <p className="text-lg sm:text-xl font-semibold" style={{ color: 'var(--txm)' }}>{p.line}</p>
              </Rise>
              <Rise from="pop" delay={0.1} className={`flex justify-center ${flip ? 'md:order-1' : ''}`}>
                <div className="relative">
                  <div aria-hidden className="absolute -inset-6 rounded-[40px] rotate-[-4deg]" style={{ background: SCREENS[key].tint }} />
                  <Screen k={key} width="min(260px, 66vw)" spots list={page.screens} />
                </div>
              </Rise>
            </div>
          );
        })}
      </section>

      <section className="section" style={{ background: 'var(--bgs)' }}>
        <div className="container-page max-w-3xl">
          <Rise className="text-center mb-8"><h2>Quick answers</h2></Rise>
          <div className="flex flex-col gap-3">
            {page.faq.map((f, i) => (
              <Rise key={f.q} delay={i * 0.06}>
                <details className="group rounded-[22px] px-5 py-4" style={{ background: 'var(--bg)', border: '1px solid var(--bd)', boxShadow: '0 4px 0 var(--bd)' }}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-extrabold" style={{ color: 'var(--tx)' }}>
                    <h3 className="text-base font-extrabold" style={{ color: 'var(--tx)' }}>{f.q}</h3>
                    <span className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-open:rotate-45" style={{ background: 'var(--pl)', color: 'var(--p-ink)' }} aria-hidden>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                    </span>
                  </summary>
                  <p className="mt-3 text-base leading-relaxed" style={{ color: 'var(--txm)' }}>{f.a}</p>
                </details>
              </Rise>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page flex flex-col items-center gap-8 text-center">
          <h2 className="text-balance">More from ChoreMaxx</h2>
          <nav aria-label="Related guides" className="flex flex-wrap justify-center gap-2">
            {others.map((l) => (
              <Link key={l.slug} href={`/${l.slug}`} className="pill">{l.crumb}</Link>
            ))}
            <Link href="/features" className="pill">All features</Link>
            <Link href="/pricing" className="pill">Pricing</Link>
          </nav>
          <Link href="/download" className="btn-primary"><PlatformGlyph size={18} />Start 7 days free</Link>
        </div>
      </section>
    </div>
  );
}
