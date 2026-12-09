import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import MvpTimelineEstimator from '@/components/MvpTimelineEstimator';
import Navigation from '@/components/Navigation';
import {
  OG_IMAGE,
  ORGANIZATION_ID,
  PERSON_ID,
  SITE_NAME,
  WEBSITE_ID,
  absoluteUrl,
} from '@/lib/site';

const title = 'MVP Scope & Launch Timeline Estimator';
const description =
  'Estimate realistic week-by-week MVP build timelines for web, iOS and Android — compare founder-led delivery vs agency schedules with zero email gate.';
const pageUrl = absoluteUrl('/tools/mvp-timeline-estimator/');

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/tools/mvp-timeline-estimator/' },
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    title,
    description,
    url: '/tools/mvp-timeline-estimator/',
    siteName: SITE_NAME,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: title }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [OG_IMAGE],
  },
};

const timelineFaqs = [
  {
    question: 'Why does a founder-led studio ship MVPs faster than a traditional agency?',
    answer:
      'Because there are no multi-week sales-to-PM-to-developer handovers or committee meetings. The engineer designing your free mockup is the same engineer writing the production frontend, API and database code.',
  },
  {
    question: 'What delays mobile app launches the most?',
    answer:
      'Apple D-U-N-S verification for limited companies, Google Play 14-day closed tests on new personal accounts, and late scope changes. Starting store account setup in week one prevents almost all avoidable launch slips.',
  },
  {
    question: 'Can we start with a web MVP and add iOS or Android later?',
    answer:
      'Yes. Building on a clean PostgreSQL + REST API backend lets you validate your workflow on web in 4–6 weeks and connect native iOS or Android apps to the exact same backend later.',
  },
];

const timelineJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      '@id': `${pageUrl}#tool`,
      name: title,
      description,
      url: pageUrl,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'All',
      inLanguage: 'en-GB',
      isAccessibleForFree: true,
      creator: { '@id': PERSON_ID },
      publisher: { '@id': ORGANIZATION_ID },
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'GBP' },
    },
    {
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: title,
      description,
      inLanguage: 'en-GB',
      isPartOf: { '@id': WEBSITE_ID },
      mainEntity: { '@id': `${pageUrl}#tool` },
      breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['#direct-answer'],
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
        { '@type': 'ListItem', position: 2, name: 'Tools', item: absoluteUrl('/tools/') },
        { '@type': 'ListItem', position: 3, name: 'MVP Timeline Estimator', item: pageUrl },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: timelineFaqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    },
  ],
};

export default function MvpTimelineEstimatorPage() {
  return (
    <div className="min-h-[100dvh] bg-paper text-ink">
      <JsonLd data={timelineJsonLd} />
      <Navigation />
      <main id="main" tabIndex={-1} className="outline-none">
        <header className="page-gutter border-b border-ink pb-14 pt-14 sm:pb-16 sm:pt-20">
          <div className="mx-auto max-w-7xl">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2 text-sm text-muted">
                <li>
                  <Link className="border-b border-line hover:border-accent hover:text-accent" href="/">Home</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link className="border-b border-line hover:border-accent hover:text-accent" href="/tools/">Tools</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-ink">MVP Timeline Estimator</li>
              </ol>
            </nav>

            <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <p className="section-label text-accent">Free schedule planner</p>
                <Link
                  href="/tools/"
                  className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-accent"
                >
                  <ArrowLeft size={15} aria-hidden="true" />
                  All planning tools
                </Link>
              </div>
              <div className="lg:col-span-8">
                <h1 className="max-w-5xl text-4xl font-semibold leading-[1.06] tracking-[-0.05em] text-ink sm:text-6xl lg:text-7xl">
                  MVP Scope &amp; Launch Timeline Estimator.
                </h1>
                <p className="mt-6 max-w-3xl text-lg leading-8 text-muted sm:text-xl">
                  Map a realistic week-by-week schedule for shipping a custom web portal, iOS app or Android release — and see how founder-led delivery compares against agency timelines.
                </p>
                <div id="direct-answer" className="mt-8 max-w-3xl border-l-2 border-accent bg-paper-light p-5">
                  <p className="section-label text-accent">Typical delivery windows</p>
                  <p className="mt-2 text-sm font-medium leading-6 text-ink">
                    With direct founder-led engineering, a focused web portal or SaaS MVP typically launches in 4–7 weeks, single-platform iOS or Android releases in 6–10 weeks, and full web + mobile suites in 10–14 weeks — roughly twice as fast as multi-layer agencies.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <section aria-label="Interactive MVP timeline estimator" className="page-gutter py-14 sm:py-20">
          <div className="mx-auto max-w-7xl">
            <MvpTimelineEstimator />
          </div>
        </section>

        <section aria-labelledby="timeline-faq-heading" className="page-gutter border-y border-line bg-paper-light py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="section-label text-accent">Schedule questions</p>
              <h2 id="timeline-faq-heading" className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
                Timeline FAQs
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-6 text-muted">
                Also explore{' '}
                <Link
                  href="/solutions/startup-mvp-development-uk/"
                  className="font-semibold text-ink underline underline-offset-4 hover:text-accent"
                >
                  MVP app development
                </Link>{' '}
                or{' '}
                <Link
                  href="/guides/how-to-scope-an-mvp-without-wasting-budget/"
                  className="font-semibold text-ink underline underline-offset-4 hover:text-accent"
                >
                  how to scope an MVP cleanly
                </Link>
                .
              </p>
            </div>
            <div className="lg:col-span-8">
              <div className="border-t border-ink">
                {timelineFaqs.map((faq) => (
                  <details key={faq.question} className="group border-b border-line">
                    <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-base font-semibold text-ink marker:content-none [&::-webkit-details-marker]:hidden">
                      <span>{faq.question}</span>
                      <ChevronDown size={18} className="shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
                    </summary>
                    <p className="pb-5 pr-8 text-sm leading-7 text-muted sm:text-base">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="page-gutter bg-paper-deep py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="section-label text-accent">Estimate budget next</p>
            </div>
            <div className="lg:col-span-8">
              <h2 className="text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
                Pair your schedule with a ballpark budget.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
                Use the interactive App Cost Calculator to estimate GBP scope ranges alongside your milestone timeline.
              </p>
              <div className="mt-7 flex flex-wrap gap-4">
                <Link
                  href="/tools/app-cost-calculator/"
                  className="inline-flex min-h-12 items-center gap-2 bg-ink px-6 text-sm font-semibold text-paper-light transition-colors hover:bg-accent"
                >
                  Open App Cost Calculator
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link
                  href="/solutions/startup-mvp-development-uk/"
                  className="inline-flex min-h-12 items-center gap-2 border border-ink px-5 text-sm font-semibold text-ink transition-colors hover:bg-paper-light"
                >
                  Explore MVP development
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
