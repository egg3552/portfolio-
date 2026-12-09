import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import Navigation from '@/components/Navigation';
import SaasVsCustomCalculator from '@/components/SaasVsCustomCalculator';
import {
  OG_IMAGE,
  ORGANIZATION_ID,
  PERSON_ID,
  SITE_NAME,
  WEBSITE_ID,
  absoluteUrl,
} from '@/lib/site';

const title = 'SaaS Per-Seat vs Custom Software Calculator';
const description =
  'Compare 3-year per-seat SaaS subscription fees against custom owned software — find your exact break-even month and calculate total savings.';
const pageUrl = absoluteUrl('/tools/saas-vs-custom-calculator/');

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/tools/saas-vs-custom-calculator/' },
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    title,
    description,
    url: '/tools/saas-vs-custom-calculator/',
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

const saasFaqs = [
  {
    question: 'When is it cheaper to build custom software instead of paying SaaS seat fees?',
    answer:
      'Once a business has 10–15+ staff paying £35–£60+ per seat per month for booking, dispatch or operations SaaS, annual rent hits £6,000–£10,000+ every year — so an owned custom web app typically breaks even inside 6–12 months.',
  },
  {
    question: 'Do custom web apps charge per user seat?',
    answer:
      'No. Once your custom application launches and final payment clears, you own 100% of the source code and can add staff, contractors or customer accounts with zero per-seat licensing fees.',
  },
  {
    question: 'When should we keep using off-the-shelf SaaS?',
    answer:
      'Keep SaaS for commodity back-office functions like payroll, email hosting or accounting (Xero/QuickBooks). Build custom software for the revenue-generating or operational workflows where SaaS forces ugly workarounds.',
  },
];

const saasJsonLd = {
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
        { '@type': 'ListItem', position: 3, name: 'SaaS vs Custom Calculator', item: pageUrl },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: saasFaqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    },
  ],
};

export default function SaasVsCustomCalculatorPage() {
  return (
    <div className="min-h-[100dvh] bg-paper text-ink">
      <JsonLd data={saasJsonLd} />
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
                <li aria-current="page" className="text-ink">SaaS vs. Custom Calculator</li>
              </ol>
            </nav>

            <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <p className="section-label text-accent">Build vs. buy calculator</p>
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
                  SaaS Per-Seat vs. Owned Software Calculator.
                </h1>
                <p className="mt-6 max-w-3xl text-lg leading-8 text-muted sm:text-xl">
                  Plug in your team size and monthly per-seat subscription costs to find the exact break-even month for switching to bespoke software you own outright.
                </p>
                <div id="direct-answer" className="mt-8 max-w-3xl border-l-2 border-accent bg-paper-light p-5">
                  <p className="section-label text-accent">Build vs. rent rule of thumb</p>
                  <p className="mt-2 text-sm font-medium leading-6 text-ink">
                    Once 15 staff pay £45/seat/month for operations SaaS (+8% annual vendor hikes), 3-year subscription rent exceeds £26,000 — whereas owning a custom £5,000 internal portal with £0 per-seat fees typically breaks even in under 9 months.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <section aria-label="Interactive SaaS vs custom calculator" className="page-gutter py-14 sm:py-20">
          <div className="mx-auto max-w-7xl">
            <SaasVsCustomCalculator />
          </div>
        </section>

        <section aria-labelledby="saas-faq-heading" className="page-gutter border-y border-line bg-paper-light py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="section-label text-accent">Build vs. buy</p>
              <h2 id="saas-faq-heading" className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
                Common questions
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-6 text-muted">
                Also read:{' '}
                <Link
                  href="/guides/bespoke-booking-system-vs-off-the-shelf-saas/"
                  className="font-semibold text-ink underline underline-offset-4 hover:text-accent"
                >
                  Bespoke booking system vs. off-the-shelf SaaS
                </Link>
                .
              </p>
            </div>
            <div className="lg:col-span-8">
              <div className="border-t border-ink">
                {saasFaqs.map((faq) => (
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
              <p className="section-label text-accent">Next step</p>
            </div>
            <div className="lg:col-span-8">
              <h2 className="text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
                Want to scope your exact build timeline?
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
                Map out week-by-week delivery milestones for a version-one web portal or mobile app.
              </p>
              <div className="mt-7 flex flex-wrap gap-4">
                <Link
                  href="/tools/mvp-timeline-estimator/"
                  className="inline-flex min-h-12 items-center gap-2 bg-ink px-6 text-sm font-semibold text-paper-light transition-colors hover:bg-accent"
                >
                  Open MVP Timeline Estimator
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link
                  href="/tools/app-cost-calculator/"
                  className="inline-flex min-h-12 items-center gap-2 border border-ink px-5 text-sm font-semibold text-ink transition-colors hover:bg-paper-light"
                >
                  Open App Cost Calculator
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
