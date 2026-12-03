import type { ReactNode } from 'react';

import { Moji } from '@/components/Brand';
import JsonLd from '@/components/seo/JsonLd';
import { breadcrumbLd } from '@/lib/seo';

/** Short, colourful page header: kicker, one headline, optional one line, floating Moji. */
export default function PageHero({ kicker, title, sub, mojis = [], children, crumb }: { kicker: string; title: ReactNode; sub?: string; mojis?: string[]; children?: ReactNode; crumb?: { name: string; path: string } }) {
  const spots = [
    ['6%', '22%', -12], ['88%', '18%', 10], ['78%', '74%', -6], ['14%', '78%', 8],
  ] as const;
  return (
    <section className="relative overflow-hidden">
      {crumb && <JsonLd data={breadcrumbLd([crumb])} />}
      <div aria-hidden className="absolute inset-0 paper-dots" style={{ maskImage: 'radial-gradient(ellipse at 50% 30%, #000 0%, transparent 70%)', WebkitMaskImage: 'radial-gradient(ellipse at 50% 30%, #000 0%, transparent 70%)' }} />
      <div aria-hidden className="blob blob-purple" style={{ width: 520, height: 520, top: -220, right: -120, opacity: 0.55 }} />
      <div aria-hidden className="blob blob-blue" style={{ width: 380, height: 380, top: 40, left: -160, opacity: 0.4 }} />
      {mojis.slice(0, 4).map((m, i) => (
        <span key={m} aria-hidden className="absolute hidden md:block floaty" style={{ left: spots[i][0], top: spots[i][1], ['--r' as string]: `${spots[i][2]}deg`, animationDelay: `${i * 0.7}s` }}>
          <Moji name={m} size={i % 2 ? 54 : 64} />
        </span>
      ))}
      <div className="container-page relative z-10 flex flex-col items-center text-center gap-5 pt-14 sm:pt-20 pb-10 sm:pb-14">
        <p className="eyebrow hero-in">{kicker}</p>
        <h1 className="text-balance hero-in" style={{ maxWidth: 820, animationDelay: '.08s' }}>{title}</h1>
        {sub && <p className="text-lg sm:text-xl hero-in" style={{ color: 'var(--txs)', maxWidth: 520, animationDelay: '.16s' }}>{sub}</p>}
        {children && <div className="hero-in" style={{ animationDelay: '.24s' }}>{children}</div>}
      </div>
    </section>
  );
}
