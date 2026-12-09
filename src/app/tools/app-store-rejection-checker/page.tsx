import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import AppStoreRejectionChecker from '@/components/AppStoreRejectionChecker';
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

const title = 'App Store & Play Rejection Risk Checker';
const description =
  'Free browser audit for iOS and Android apps — check 15 Apple App Review and Google Play rejection traps before uploading your build, plus StoreVet CLI.';
const pageUrl = absoluteUrl('/tools/app-store-rejection-checker/');

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/tools/app-store-rejection-checker/' },
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    title,
    description,
    url: '/tools/app-store-rejection-checker/',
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

const checkerFaqs = [
  {
    question: 'What are the most common Apple App Store rejection reasons?',
    answer:
      'The top avoidable rejections are Guideline 2.1 (incomplete features, missing demo credentials, broken links), 5.1.1(i) (vague Info.plist permission prompts), ITMS-91053 (missing PrivacyInfo.xcprivacy declarations), 5.1.1(v) (missing in-app account deletion) and 3.1.1 (missing Restore Purchases).',
  },
  {
    question: 'Can I scan my iOS or Android repository automatically?',
    answer:
      'Yes. Run npx storevet . locally in your Swift, Android, React Native or Flutter project — StoreVet is M.A. Studio’s free, MIT open-source CLI and MCP server that catches these blockers offline with zero API keys.',
  },
  {
    question: 'Do Google Play apps also require account deletion?',
    answer:
      'Yes. If users can create accounts inside your Android app, Google Play requires both an in-app deletion path and a live public web URL where users can request account deletion.',
  },
];

const checkerJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      '@id': `${pageUrl}#tool`,
      name: title,
      description,
      url: pageUrl,
      applicationCategory: 'DeveloperApplication',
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
        { '@type': 'ListItem', position: 3, name: 'Rejection Risk Checker', item: pageUrl },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: checkerFaqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    },
  ],
};

export default function AppStoreRejectionCheckerPage() {
  return (
    <div className="min-h-[100dvh] bg-paper text-ink">
      <JsonLd data={checkerJsonLd} />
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
                <li aria-current="page" className="text-ink">App Store Rejection Risk Checker</li>
              </ol>
            </nav>

            <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <p className="section-label text-accent">Pre-submission audit tool</p>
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
                  App Store &amp; Google Play Rejection Risk Checker.
                </h1>
                <p className="mt-6 max-w-3xl text-lg leading-8 text-muted sm:text-xl">
                  Catch the 15 most common Apple App Review and Google Play submission blockers in your browser — built from M.A. Studio’s live iOS launches and open-source StoreVet scanner.
                </p>
                <div id="direct-answer" className="mt-8 max-w-3xl border-l-2 border-accent bg-paper-light p-5">
                  <p className="section-label text-accent">Top submission blockers</p>
                  <p className="mt-2 text-sm font-medium leading-6 text-ink">
                    Most avoidable App Store and Google Play rejections stem from missing PrivacyInfo.xcprivacy declarations (ITMS-91053), vague Info.plist strings (5.1.1(i)), missing in-app account deletion (5.1.1(v)), missing Restore Purchases (3.1.1) or Android targetSdk below API 35.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <section aria-label="Interactive App Store rejection risk checker" className="page-gutter py-14 sm:py-20">
          <div className="mx-auto max-w-7xl">
            <AppStoreRejectionChecker />
          </div>
        </section>

        <section aria-labelledby="checker-faq-heading" className="page-gutter border-y border-line bg-paper-light py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="section-label text-accent">Store compliance</p>
              <h2 id="checker-faq-heading" className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
                Review FAQs
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-6 text-muted">
                Read the deep dive:{' '}
                <Link
                  href="/guides/apple-app-review-rejection-checklist-ios/"
                  className="font-semibold text-ink underline underline-offset-4 hover:text-accent"
                >
                  Apple App Review rejection checklist
                </Link>{' '}
                or inspect{' '}
                <Link
                  href="/work/storevet/"
                  className="font-semibold text-ink underline underline-offset-4 hover:text-accent"
                >
                  StoreVet CLI
                </Link>
                .
              </p>
            </div>
            <div className="lg:col-span-8">
              <div className="border-t border-ink">
                {checkerFaqs.map((faq) => (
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
              <p className="section-label text-accent">Related release tools</p>
            </div>
            <div className="lg:col-span-8">
              <h2 className="text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
                Track every launch milestone end to end.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
                Pair this pre-submission check with our persistent App Store &amp; Google Play Launch Tracker.
              </p>
              <div className="mt-7 flex flex-wrap gap-4">
                <Link
                  href="/tools/app-launch-checklist/"
                  className="inline-flex min-h-12 items-center gap-2 bg-ink px-6 text-sm font-semibold text-paper-light transition-colors hover:bg-accent"
                >
                  Open App Store Launch Tracker
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link
                  href="/work/storevet/"
                  className="inline-flex min-h-12 items-center gap-2 border border-ink px-5 text-sm font-semibold text-ink transition-colors hover:bg-paper-light"
                >
                  Explore StoreVet CLI &amp; MCP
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
