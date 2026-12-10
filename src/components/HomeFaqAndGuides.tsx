import { ArrowRight, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { guides } from '@/data/guides';
import { buildContactHref } from '@/lib/track';
import TrackedLink from './TrackedLink';

export const homeFaqs = [
  {
    question: 'How much does custom internal software or a mobile app cost?',
    answer:
      'Starter internal web apps and portals begin at £2,500 (~$3,200 USD), multi-role applications start at £5,000, and complex platforms start at £10,000. Every project begins with a free concept mockup and fixed written scope.',
  },
  {
    question: 'What is included in the free concept mockup?',
    answer:
      'Send a short brief describing your workflow bottleneck or app idea. Matthew Alden prepares a tailored visual concept of the primary screen alongside a fixed-price written scope and timeline — zero obligation, NDA available.',
  },
  {
    question: 'Do you build iOS and Android apps as well as internal web apps?',
    answer:
      'Yes — standalone iOS/Android releases or full web portals and mobile apps connected through one shared backend and PostgreSQL database.',
  },
  {
    question: 'Do we own 100% of the source code after launch?',
    answer:
      'Yes. Full ownership of your custom source code and database schema transfers to your business upon final payment, with optional hosting/support and zero lock-in.',
  },
  {
    question: 'Do you work with businesses outside the UK?',
    answer:
      'Yes. M.A. Studio is UK-based and works directly with established SMBs across the UK, US, Canada, and Australia using written milestones, staging builds, and replies within 1 business day.',
  },
];

const quickLinks = [
  { href: '/tools/app-cost-calculator/', label: 'App & Web Cost Calculator' },
  { href: '/tools/software-roi-calculator/', label: 'Custom Software ROI Calculator' },
  { href: '/tools/app-store-rejection-checker/', label: 'App Store Rejection Checker' },
  { href: '/tools/app-launch-checklist/', label: 'App Store & Play Launch Tracker' },
];

export default function HomeFaqAndGuides() {
  return (
    <section
      id="guides-faq"
      aria-labelledby="guides-faq-heading"
      className="page-gutter border-t border-line bg-paper py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="section-label text-accent">FAQ &amp; planning tools</p>
            <h2
              id="guides-faq-heading"
              className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl"
            >
              Quick answers
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-6 text-muted">
              Estimate your budget or ROI first, or ask directly for an honest custom-vs-SaaS recommendation.
            </p>

            <div className="mt-6 border-t border-line pt-5">
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-muted">
                Free scoping tools
              </p>
              <ul className="mt-3 space-y-1">
                {quickLinks.map((item) => (
                  <li key={item.href}>
                    <TrackedLink
                      href={item.href}
                      eventProps={{ location: 'home_tools_quicklink', label: item.label }}
                      className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-accent"
                    >
                      <span>{item.label}</span>
                      <ArrowRight size={13} className="shrink-0 text-accent" aria-hidden="true" />
                    </TrackedLink>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-4">
                <Link
                  href="/tools/"
                  className="inline-flex min-h-10 items-center gap-1.5 border-b border-ink text-xs font-semibold uppercase tracking-[0.1em] text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  All 6 tools
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
                <Link
                  href="/guides/"
                  className="inline-flex min-h-10 items-center gap-1.5 border-b border-line text-xs font-semibold uppercase tracking-[0.1em] text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  All {guides.length} buyer guides
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="border-t border-ink">
              {homeFaqs.map((faq) => (
                <details key={faq.question} className="group border-b border-line">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3.5 text-base font-semibold text-ink marker:content-none [&::-webkit-details-marker]:hidden">
                    <span>{faq.question}</span>
                    <ChevronDown
                      size={18}
                      className="shrink-0 transition-transform group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="pb-4 pr-8 text-sm leading-6 text-muted">{faq.answer}</p>
                </details>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border border-ink bg-paper-light p-5">
              <div>
                <p className="text-sm font-semibold text-ink">Ready to see what your software could look like?</p>
                <p className="mt-0.5 text-xs leading-5 text-muted">
                  Free concept mockup + fixed-price written scope · Direct founder reply within 1 business day.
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
