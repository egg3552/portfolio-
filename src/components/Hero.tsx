import { ArrowRight, Check } from 'lucide-react';
import TrackedLink from './TrackedLink';
import { buildContactHref } from '@/lib/track';

const firstSteps = [
  {
    step: '01',
    title: 'Send a 2-minute brief',
    detail: 'Outline the manual workflow, internal tool or mobile app your team or customers need.',
  },
  {
    step: '02',
    title: 'Review a free concept mockup',
    detail: 'Receive a visual screen concept alongside a fixed-price written scope before any deposit.',
  },
  {
    step: '03',
    title: 'Ship directly with the founder',
    detail: 'Test live milestone builds with Matthew Alden and take 100% code ownership at handover.',
  },
];

export default function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="page-gutter relative bg-paper"
    >
      <div className="mx-auto w-full max-w-7xl pb-14 pt-10 sm:pb-16 sm:pt-14 lg:pb-20 lg:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <p className="section-label mb-6 flex items-center gap-3 text-accent">
              <span className="h-px w-6 shrink-0 bg-accent sm:w-9" aria-hidden="true" />
              <span className="min-w-0">M.A. Studio · Custom SMB software &amp; mobile apps</span>
            </p>

            <h1
              id="hero-heading"
              className="max-w-5xl text-[clamp(2.35rem,5.4vw,5.25rem)] font-semibold leading-[1.03] tracking-[-0.05em] text-ink"
            >
              Custom internal software{' '}
              <span className="font-normal text-muted">and mobile apps </span>
              <span className="font-normal text-accent">for growing businesses.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:mt-7 sm:text-xl">
              Replace fragile spreadsheets, manual workflows and off-the-shelf limits with bespoke web portals, iOS apps and Android apps — designed and engineered directly with founder Matthew Alden.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row">
              <TrackedLink
                href={buildContactHref({ intent: 'mockup' })}
                eventProps={{ location: 'hero_primary', label: 'Request a free mockup', intent: 'mockup' }}
                className="inline-flex min-h-12 items-center justify-center gap-3 bg-ink px-6 py-3 text-sm font-semibold text-paper-light transition-colors hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                Request a free mockup
                <ArrowRight size={18} aria-hidden="true" />
              </TrackedLink>
              <TrackedLink
                href="#projects"
                eventProps={{ location: 'hero_secondary', label: 'View live shipped apps' }}
                className="inline-flex min-h-12 items-center justify-center border border-ink px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-paper-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                View live shipped apps
              </TrackedLink>
            </div>

            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-muted">
              <li className="inline-flex items-center gap-1.5">
                <Check size={14} className="shrink-0 text-accent" aria-hidden="true" />
                Free concept mockup &amp; written scope
              </li>
              <li className="inline-flex items-center gap-1.5">
                <Check size={14} className="shrink-0 text-accent" aria-hidden="true" />
                No obligation · NDA available
              </li>
              <li className="inline-flex items-center gap-1.5">
                <Check size={14} className="shrink-0 text-accent" aria-hidden="true" />
                100% custom code ownership
              </li>
            </ul>
          </div>

          <aside
            className="border-t border-line pt-7 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0"
            aria-label="What happens next"
          >
            <p className="section-label text-accent">Zero-risk first step</p>
            <p className="mt-3 text-xl font-semibold leading-snug tracking-[-0.025em] text-ink sm:text-2xl">
              See your software before committing a penny.
            </p>
            <ol className="mt-6 border-t border-line">
              {firstSteps.map((item) => (
                <li key={item.step} className="grid grid-cols-[1.75rem_1fr] gap-3 border-b border-line py-4 last:border-b-0">
                  <span className="font-mono text-xs font-semibold text-accent">{item.step}</span>
                  <div>
                    <p className="text-sm font-semibold text-ink">{item.title}</p>
                    <p className="mt-1 text-xs leading-5 text-muted">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </div>
    </section>
  );
}
