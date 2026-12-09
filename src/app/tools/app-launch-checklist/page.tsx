import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import AppLaunchChecklist from '@/components/AppLaunchChecklist';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import Navigation from '@/components/Navigation';
import {
  OG_IMAGE,
  ORGANIZATION_ID,
  PERSON_ID,
  SITE_NAME,
  WEBSITE_ID,
  absoluteUrl,
} from '@/lib/site';

const title = 'App Store & Play Launch Tracker Checklist';
const description =
  'Free interactive App Store launch tracker and Google Play checklist — Apple Developer (£79/yr), TestFlight, Play Console closed tests and UK review.';
const pageUrl = absoluteUrl('/tools/app-launch-checklist/');

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/tools/app-launch-checklist/' },
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    title,
    description,
    url: '/tools/app-launch-checklist/',
    siteName: SITE_NAME,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'M.A. Studio App Store and Google Play Launch Checklist UK',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [OG_IMAGE],
  },
};

const checklistFaqs = [
  {
    question: 'How do I use an App Store launch tracker to avoid submission rejections?',
    answer:
      'Track developer enrolment, TestFlight or Play Console closed tests, privacy declarations, account deletion flows and screenshots weeks before launch — and run a preflight repository audit with StoreVet CLI before uploading your release build.',
  },
  {
    question: 'How much do Apple and Google developer accounts cost in the UK?',
    answer:
      'The Apple Developer Program costs £79 per year in the UK. Google Play Console charges a $25 one-off registration fee. Paying these under your own business accounts ensures you always own your store listings and revenue.',
  },
  {
    question: 'How long do Apple App Store and Google Play reviews take?',
    answer:
      'Apple often reviews builds within 24–48 hours, though first submissions can receive feedback requiring a quick follow-up build. Google Play review times range from a couple of days up to a week, plus the 14-day closed test requirement if you use a new personal Play account.',
  },
  {
    question: 'Why does Apple ask for a D-U-N-S number for UK companies?',
    answer:
      'If you enrol as a UK Limited company rather than an individual, Apple uses a free D-U-N-S number to verify your legal business entity so your company name appears as the seller on the App Store.',
  },
  {
    question: 'Do I need a website to launch an iOS or Android app?',
    answer:
      'Yes — at minimum you need live public HTTPS URLs for your privacy policy and support page. Having a dedicated, SEO-optimised landing page also lets potential UK customers find your app in Google Search.',
  },
];

const checklistJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      '@id': `${pageUrl}#tool`,
      name: 'App Store & Google Play Launch Checklist UK',
      description,
      url: pageUrl,
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'All',
      inLanguage: 'en-GB',
      isAccessibleForFree: true,
      creator: { '@id': PERSON_ID },
      publisher: { '@id': ORGANIZATION_ID },
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'GBP',
      },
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
        { '@type': 'ListItem', position: 3, name: 'App Launch Checklist', item: pageUrl },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: checklistFaqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
  ],
};

export default function AppLaunchChecklistPage() {
  return (
    <div className="min-h-[100dvh] bg-paper text-ink">
      <JsonLd data={checklistJsonLd} />
      <Navigation />
      <main id="main" tabIndex={-1} className="outline-none">
        <header className="page-gutter border-b border-ink pb-14 pt-14 sm:pb-16 sm:pt-20">
          <div className="mx-auto max-w-7xl">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2 text-sm text-muted">
                <li>
                  <Link className="border-b border-line hover:border-accent hover:text-accent" href="/">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link className="border-b border-line hover:border-accent hover:text-accent" href="/tools/">
                    Tools
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-ink">
                  App Launch Checklist
                </li>
              </ol>
            </nav>

            <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <p className="section-label text-accent">Free UK release checklist</p>
                <Link
                  href="/tools/"
                  className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-accent"
                >
                  <ArrowLeft size={15} aria-hidden="true" />
                  All free tools
                </Link>
              </div>
              <div className="lg:col-span-8">
                <h1 className="max-w-5xl text-4xl font-semibold leading-[1.06] tracking-[-0.05em] text-ink sm:text-6xl lg:text-7xl">
                  App Store &amp; Google Play Launch Tracker.
                </h1>
                <p className="mt-6 max-w-3xl text-lg leading-8 text-muted sm:text-xl">
                  A free, interactive App Store launch tracker and Google Play release checklist — covering Apple Developer (£79/yr), TestFlight, Play Console testing tracks, GDPR privacy declarations and review milestones.
                </p>
                <div id="direct-answer" className="mt-8 max-w-3xl border-l-2 border-accent bg-paper-light p-5">
                  <p className="section-label text-accent">What this launch tracker covers</p>
                  <p className="mt-2 text-sm font-medium leading-6 text-ink">
                    Track all 21 Apple App Store (£79/yr) and Google Play ($25 one-off) release milestones in your browser with local auto-save — from D-U-N-S enrolment and TestFlight beta builds to Play 14-day closed testing and privacy compliance.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <section aria-label="Interactive App Store and Google Play launch checklist" className="page-gutter py-14 sm:py-20">
          <div className="mx-auto max-w-7xl">
            <AppLaunchChecklist />
          </div>
        </section>

        <section
          aria-labelledby="checklist-faq-heading"
          className="page-gutter border-y border-line bg-paper-light py-16 sm:py-20"
        >
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="section-label text-accent">Release questions</p>
              <h2
                id="checklist-faq-heading"
                className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl"
              >
                App submission FAQs
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-6 text-muted">
                Inspect live published iOS apps in the{' '}
                <Link
                  href="/work/soundsgood-travel/"
                  className="font-semibold text-ink underline underline-offset-4 hover:text-accent"
                >
                  SoundsGood Travel
                </Link>{' '}
                and{' '}
                <Link
                  href="/work/frostoji/"
                  className="font-semibold text-ink underline underline-offset-4 hover:text-accent"
                >
                  Frostoji
                </Link>{' '}
                case studies, or explore{' '}
                <Link
                  href="/services/ios-app-development/"
                  className="font-semibold text-ink underline underline-offset-4 hover:text-accent"
                >
                  iOS
                </Link>{' '}
                and{' '}
                <Link
                  href="/services/android-app-development/"
                  className="font-semibold text-ink underline underline-offset-4 hover:text-accent"
                >
                  Android development
                </Link>
                .
              </p>
            </div>
            <div className="lg:col-span-8">
              <div className="border-t border-ink">
                {checklistFaqs.map((faq) => (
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
            </div>
          </div>
        </section>

        <section className="page-gutter bg-paper-deep py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="section-label text-accent">Estimate your budget</p>
            </div>
            <div className="lg:col-span-8">
              <h2 className="text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
                Still working out your build budget?
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
                Use the UK App &amp; Web App Cost Calculator to estimate platform scope, features and indicative GBP pricing in two minutes.
              </p>
              <div className="mt-7 flex flex-wrap gap-4">
                <Link
                  href="/work/storevet/"
                  className="inline-flex min-h-12 items-center gap-2 bg-ink px-6 text-sm font-semibold text-paper-light transition-colors hover:bg-accent"
                >
                  Automate code checks with StoreVet CLI
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link
                  href="/tools/app-cost-calculator/"
                  className="inline-flex min-h-12 items-center gap-2 border border-ink px-5 text-sm font-semibold text-ink transition-colors hover:bg-paper-light"
                >
                  Open App Cost Calculator
                </Link>
                <Link
                  href="/guides/how-much-does-it-cost-to-build-an-app-uk/"
                  className="inline-flex min-h-12 items-center gap-2 border border-line px-5 text-sm font-semibold text-ink transition-colors hover:border-ink hover:bg-paper-light"
                >
                  Read UK mobile app cost guide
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
