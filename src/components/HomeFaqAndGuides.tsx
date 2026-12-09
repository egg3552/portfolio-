import { ArrowRight, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { guides } from '@/data/guides';
import { buildContactHref } from '@/lib/track';
import TrackedLink from './TrackedLink';

export const homeFaqs = [
  {
    question: 'How much does custom internal software or a mobile app cost?',
    answer:
      'Starter internal web apps and customer portals begin at £2,500 (~$3,200 USD), expanded multi-role applications with billing or API integrations start at £5,000, and complex platforms start at £10,000. iOS and Android apps are quoted around your agreed first release, and every engagement starts with a free concept mockup and fixed written scope.',
  },
  {
    question: 'What is included in the free concept mockup?',
    answer:
      'Share a short brief describing your current workflow bottleneck or mobile app idea. Matthew Alden will prepare a tailored visual concept of the primary screen alongside a fixed-price written scope and timeline — with zero obligation and an NDA available on request.',
  },
  {
    question: 'Do you build iOS and Android apps as well as internal web apps?',
    answer:
      'Yes. M.A. Studio designs and builds internal web portals, iOS apps for iPhone and iPad, and Android apps — either as a focused standalone release or connected through one shared backend and PostgreSQL database.',
  },
  {
    question: 'Do we own 100% of the source code after launch?',
    answer:
      'Yes. Complete ownership of your custom source code and database schema transfers to your business after final payment. Managed hosting and support retainers remain completely optional, with zero vendor lock-in.',
  },
  {
    question: 'Do you work with businesses outside the UK?',
    answer:
      'Yes. M.A. Studio is based in the UK and works directly with established SMBs across the UK, US, Canada, Australia and other English-speaking markets — using clear written milestones, staging builds and replies within one business day.',
  },
];

const featuredGuideSlugs = [
  'custom-internal-software-vs-spreadsheets',
  'bespoke-booking-system-vs-off-the-shelf-saas',
  'how-to-tell-how-much-an-app-costs',
];

export default function HomeFaqAndGuides() {
  const featuredGuides = featuredGuideSlugs
    .map((slug) => guides.find((guide) => guide.slug === slug))
    .filter((guide): guide is (typeof guides)[number] => Boolean(guide));

  return (
    <section
      id="guides-faq"
      aria-labelledby="guides-faq-heading"
      className="page-gutter border-t border-line bg-paper py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl space-y-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="section-label text-accent">Planning tools &amp; guides</p>
            <h2
              id="guides-faq-heading"
              className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl"
            >
              Clear numbers before you scope.
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-6 text-muted">
              Estimate your build budget, track App Store &amp; Google Play milestones, or read practical software scoping guides.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              <Link
                href="/tools/"
                className="inline-flex min-h-11 items-center gap-2 border-b border-ink text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
              >
                Try planning tools
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link
                href="/guides/"
                className="inline-flex min-h-11 items-center gap-2 border-b border-line text-sm font-semibold text-muted transition-colors hover:border-accent hover:text-accent"
              >
                All {guides.length} guides
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="space-y-8 lg:col-span-8">
            <div className="grid gap-6 sm:grid-cols-2">
              <article className="flex flex-col border border-ink bg-paper-light p-6">
                <p className="section-label text-accent">Interactive calculator</p>
                <h3 className="mt-3 text-xl font-semibold leading-snug tracking-[-0.025em] text-ink">
                  <Link href="/tools/app-cost-calculator/" className="transition-colors hover:text-accent">
                    App &amp; Web Software Cost Calculator
                  </Link>
                </h3>
                <p className="mt-2.5 text-sm leading-6 text-muted">
                  Pick platforms, user roles, payments and integrations for an instant range tied to M.A. Studio’s tiers.
                </p>
                <TrackedLink
                  href="/tools/app-cost-calculator/"
                  eventProps={{ location: 'home_tools_card', label: 'Estimate your project' }}
                  className="mt-auto inline-flex min-h-11 w-fit items-center gap-2 border-b border-ink pt-4 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  Estimate your project
                  <ArrowRight size={14} aria-hidden="true" />
                </TrackedLink>
              </article>

              <article className="flex flex-col border border-ink bg-paper-light p-6">
                <p className="section-label text-accent">Interactive launch tracker</p>
                <h3 className="mt-3 text-xl font-semibold leading-snug tracking-[-0.025em] text-ink">
                  <Link href="/tools/app-launch-checklist/" className="transition-colors hover:text-accent">
                    App Store &amp; Google Play Launch Tracker
                  </Link>
                </h3>
                <p className="mt-2.5 text-sm leading-6 text-muted">
                  Track Apple Developer, TestFlight, Play Console testing tracks and store privacy requirements.
                </p>
                <TrackedLink
                  href="/tools/app-launch-checklist/"
                  eventProps={{ location: 'home_tools_card', label: 'Open launch tracker' }}
                  className="mt-auto inline-flex min-h-11 w-fit items-center gap-2 border-b border-ink pt-4 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  Open launch tracker
                  <ArrowRight size={14} aria-hidden="true" />
                </TrackedLink>
              </article>
            </div>

            <div className="grid gap-8 border-t border-line pt-8 sm:grid-cols-3">
              {featuredGuides.map((guide) => (
                <article key={guide.slug} className="flex flex-col border-t border-line pt-5 lg:border-t lg:border-ink">
                  <p className="section-label text-muted">{guide.eyebrow}</p>
                  <h3 className="mt-3 text-lg font-semibold leading-snug tracking-[-0.02em] text-ink">
                    <Link href={`/guides/${guide.slug}/`} className="transition-colors hover:text-accent">
                      {guide.title}
                    </Link>
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted">{guide.summary}</p>
                  <Link
                    href={`/guides/${guide.slug}/`}
                    className="mt-auto inline-flex min-h-11 w-fit items-center gap-2 border-b border-ink pt-4 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    Read guide
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-10 border-t border-line pt-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="section-label text-accent">Frequently asked questions</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
              Quick answers
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-6 text-muted">
              Still weighing custom build vs. off-the-shelf tools? Ask directly and get an honest recommendation.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="border-t border-ink">
              {homeFaqs.map((faq) => (
                <details key={faq.question} className="group border-b border-line">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-base font-semibold text-ink marker:content-none [&::-webkit-details-marker]:hidden">
                    <span>{faq.question}</span>
                    <ChevronDown
                      size={18}
                      className="shrink-0 transition-transform group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="pb-5 pr-8 text-sm leading-7 text-muted sm:text-base">{faq.answer}</p>
                </details>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border border-ink bg-paper-light p-5 sm:p-6">
              <div>
                <p className="text-sm font-semibold text-ink">Ready to see what your software could look like?</p>
                <p className="mt-1 text-xs leading-5 text-muted">
                  Free concept mockup + written scope · Direct founder reply within 1 business day.
                </p>
              </div>
              <TrackedLink
                href={buildContactHref({ intent: 'mockup' })}
                eventProps={{ location: 'home_faq_cta', label: 'Request a free mockup', intent: 'mockup' }}
                className="inline-flex min-h-11 shrink-0 items-center gap-2 bg-ink px-5 text-sm font-semibold text-paper-light transition-colors hover:bg-accent"
              >
                Request a free mockup
                <ArrowRight size={15} aria-hidden="true" />
              </TrackedLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
