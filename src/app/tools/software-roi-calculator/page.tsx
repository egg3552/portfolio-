import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import Navigation from '@/components/Navigation';
import SoftwareRoiCalculator from '@/components/SoftwareRoiCalculator';
import {
  OG_IMAGE,
  ORGANIZATION_ID,
  PERSON_ID,
  SITE_NAME,
  WEBSITE_ID,
  absoluteUrl,
} from '@/lib/site';

const title = 'Spreadsheet vs Custom Software ROI Calculator';
const description =
  'Calculate how much manual spreadsheets cost your team each year vs custom internal software — payback period, 3-year savings and scope estimate.';
const pageUrl = absoluteUrl('/tools/software-roi-calculator/');

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/tools/software-roi-calculator/' },
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    title,
    description,
    url: '/tools/software-roi-calculator/',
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

const roiFaqs = [
  {
    question: 'When does replacing Excel or Google Sheets with custom software pay for itself?',
    answer:
      'For an 8-person team losing 4 hours per person per week to manual re-keying and status chasing at £28/hr, spreadsheet drag exceeds £40,000/year — meaning a £2,500–£5,000 internal web app typically pays back its build cost in under 2–3 months.',
  },
  {
    question: 'Do we have to replace every spreadsheet at once?',
    answer:
      'No. The lowest-risk approach is replacing one high-friction workflow (such as job intake, dispatch or client status tracking) first, keeping CSV export built in for finance.',
  },
  {
    question: 'Can we preview the internal tool before paying a deposit?',
    answer:
      'Yes. Copy or send your ROI summary above to request a free concept mockup of the primary dashboard screen alongside a fixed-price written scope.',
  },
];

const roiJsonLd = {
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
        { '@type': 'ListItem', position: 3, name: 'Software ROI Calculator', item: pageUrl },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: roiFaqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    },
  ],
};

export default function SoftwareRoiCalculatorPage() {
  return (
    <div className="min-h-[100dvh] bg-paper text-ink">
      <JsonLd data={roiJsonLd} />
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
                <li aria-current="page" className="text-ink">Software ROI Calculator</li>
              </ol>
            </nav>

            <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <p className="section-label text-accent">Free SMB ROI calculator</p>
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
                  Spreadsheet vs. Custom Software ROI Calculator.
                </h1>
                <p className="mt-6 max-w-3xl text-lg leading-8 text-muted sm:text-xl">
                  Measure the true annual staff cost of running operations inside shared Excel or Google Sheets — and see how quickly a bespoke internal web app pays for itself.
                </p>
                <div id="direct-answer" className="mt-8 max-w-3xl border-l-2 border-accent bg-paper-light p-5">
                  <p className="section-label text-accent">Quick benchmark</p>
                  <p className="mt-2 text-sm font-medium leading-6 text-ink">
                    An 8-person team spending 4 hours per person weekly on manual spreadsheet chasing at £28/hr loses £43,000+ per year in staff time — meaning a £2,500–£5,000 internal web app typically pays back inside 1–3 months with zero per-seat fees.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <section aria-label="Interactive spreadsheet ROI calculator" className="page-gutter py-14 sm:py-20">
          <div className="mx-auto max-w-7xl">
            <SoftwareRoiCalculator />
          </div>
        </section>

        <section aria-labelledby="roi-faq-heading" className="page-gutter border-y border-line bg-paper-light py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="section-label text-accent">ROI questions</p>
              <h2 id="roi-faq-heading" className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
                Moving off spreadsheets
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-6 text-muted">
                Read the full guide:{' '}
                <Link
                  href="/guides/custom-internal-software-vs-spreadsheets/"
                  className="font-semibold text-ink underline underline-offset-4 hover:text-accent"
                >
                  Custom internal software vs. spreadsheets for SMBs
                </Link>
                .
              </p>
            </div>
            <div className="lg:col-span-8">
              <div className="border-t border-ink">
                {roiFaqs.map((faq) => (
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
              <p className="section-label text-accent">Compare another angle</p>
            </div>
            <div className="lg:col-span-8">
              <h2 className="text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
                Already paying monthly per-seat SaaS fees?
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
                Compare 3-year per-seat subscription costs against owning your own custom portal with zero user-seat limits.
              </p>
              <div className="mt-7 flex flex-wrap gap-4">
                <Link
                  href="/tools/saas-vs-custom-calculator/"
                  className="inline-flex min-h-12 items-center gap-2 bg-ink px-6 text-sm font-semibold text-paper-light transition-colors hover:bg-accent"
                >
                  Open SaaS vs. Custom Calculator
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link
                  href="/solutions/customer-portal-development-uk/"
                  className="inline-flex min-h-12 items-center gap-2 border border-ink px-5 text-sm font-semibold text-ink transition-colors hover:bg-paper-light"
                >
                  Explore customer portals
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
