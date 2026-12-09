import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import AppCostCalculator from '@/components/AppCostCalculator';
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

const title = 'UK App & Web App Cost Calculator';
const description =
  'How to tell how much an app costs in the UK: pick web, iOS or Android platforms, user roles and features for an honest GBP scope estimate — no email gate.';
const pageUrl = absoluteUrl('/tools/app-cost-calculator/');

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/tools/app-cost-calculator/' },
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    title,
    description,
    url: '/tools/app-cost-calculator/',
    siteName: SITE_NAME,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'M.A. Studio UK App and Web App Cost Calculator',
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

const calculatorFaqs = [
  {
    question: 'How can you tell how much an app will cost before requesting quotes?',
    answer:
      'Break the scope into four cost drivers: target platforms (web, iOS, Android), number of user roles (e.g. customer vs admin), third-party integrations (payments, calendars, CRM APIs) and store compliance. Selecting those options above gives a realistic mobile or web app development cost range in the UK immediately.',
  },
  {
    question: 'How accurate is this UK app cost estimator?',
    answer:
      'It maps directly to M.A. Studio’s real UK starting tiers (£500 bespoke business websites, £2,500 starter web apps, £5,000 expanded web apps, £10,000+ complex platforms) and typical feature effort. It gives a realistic planning range before you request a written fixed-scope quote.',
  },
  {
    question: 'Why are UK agency quotes often 2–3× higher than a founder-led studio?',
    answer:
      'Traditional agencies price in account managers, sales staff, office overheads and multi-layer handovers. Working directly with Matthew Alden means your budget goes straight into design, full-stack engineering and launch delivery.',
  },
  {
    question: 'Are Apple App Store and Google Play fees included in the build price?',
    answer:
      'No — you pay Apple (£79/year) and Google ($25 one-off) directly so your apps, reviews and payouts always remain under your own company developer accounts.',
  },
  {
    question: 'Can I start smaller and add features after launch?',
    answer:
      'Yes. Scoping a clean version one around the single main customer or staff workflow keeps initial cost lower, proves real usage quickly, and lets you expand on the same owned codebase later.',
  },
];

const calculatorJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      '@id': `${pageUrl}#tool`,
      name: 'UK App & Web App Cost Calculator',
      description,
      url: pageUrl,
      applicationCategory: 'BusinessApplication',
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
        { '@type': 'ListItem', position: 3, name: 'App Cost Calculator', item: pageUrl },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: calculatorFaqs.map((faq) => ({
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

export default function AppCostCalculatorPage() {
  return (
    <div className="min-h-[100dvh] bg-paper text-ink">
      <JsonLd data={calculatorJsonLd} />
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
                  App Cost Calculator
                </li>
              </ol>
            </nav>

            <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <p className="section-label text-accent">Free UK planning tool</p>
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
                  UK App &amp; Web App Cost Calculator.
                </h1>
                <p className="mt-6 max-w-3xl text-lg leading-8 text-muted sm:text-xl">
                  Select your target platforms, user roles, payments and integrations to see a realistic GBP budget range, estimated timeline and ready-to-send project brief — with no email gate.
                </p>
                <div id="direct-answer" className="mt-8 max-w-3xl border-l-2 border-accent bg-paper-light p-5">
                  <p className="section-label text-accent">How to tell how much an app costs</p>
                  <p className="mt-2 text-sm font-medium leading-6 text-ink">
                    In the UK, starter custom web apps begin at £2,500, expanded multi-role apps at £5,000, and full web + mobile platforms at £10,000+. Select your platform, roles and features below for an instant studio vs. agency range — no signup required.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <section aria-label="Interactive UK app cost estimator" className="page-gutter py-14 sm:py-20">
          <div className="mx-auto max-w-7xl">
            <AppCostCalculator />
          </div>
        </section>

        <section
          aria-labelledby="calculator-faq-heading"
          className="page-gutter border-y border-line bg-paper-light py-16 sm:py-20"
        >
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="section-label text-accent">Estimator questions</p>
              <h2
                id="calculator-faq-heading"
                className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl"
              >
                How pricing works
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-6 text-muted">
                Want the full breakdown? Read{' '}
                <Link
                  href="/guides/how-to-tell-how-much-an-app-costs/"
                  className="font-semibold text-ink underline underline-offset-4 hover:text-accent"
                >
                  how to tell how much an app costs
                </Link>
                , our{' '}
                <Link
                  href="/guides/how-much-does-a-custom-web-app-cost-uk/"
                  className="font-semibold text-ink underline underline-offset-4 hover:text-accent"
                >
                  UK web app cost guide
                </Link>{' '}
                or{' '}
                <Link
                  href="/guides/how-much-does-it-cost-to-build-an-app-uk/"
                  className="font-semibold text-ink underline underline-offset-4 hover:text-accent"
                >
                  iOS &amp; Android app budget guide
                </Link>
                .
              </p>
            </div>
            <div className="lg:col-span-8">
              <div className="border-t border-ink">
                {calculatorFaqs.map((faq) => (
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
              <p className="section-label text-accent">Next planning tool</p>
            </div>
            <div className="lg:col-span-8">
              <h2 className="text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
                Planning an iPhone or Android release?
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
                Walk through our interactive App Store &amp; Google Play Launch Checklist to plan developer accounts, TestFlight, Play Console testing tracks and review requirements early.
              </p>
              <div className="mt-7 flex flex-wrap gap-4">
                <Link
                  href="/tools/app-launch-checklist/"
                  className="inline-flex min-h-12 items-center gap-2 bg-ink px-6 text-sm font-semibold text-paper-light transition-colors hover:bg-accent"
                >
                  Open App Launch Checklist
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link
                  href="/services/"
                  className="inline-flex min-h-12 items-center gap-2 border border-ink px-5 text-sm font-semibold text-ink transition-colors hover:bg-paper-light"
                >
                  Compare all services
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
