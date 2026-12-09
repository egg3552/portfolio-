import type { Metadata } from 'next';
import { ArrowRight, Calculator, CalendarClock, ClipboardCheck, ShieldAlert, TrendingUp, Wallet } from 'lucide-react';
import Link from 'next/link';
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

const title = 'Free UK App & Website Planning Tools';
const description =
  'Free interactive UK planning tools from M.A. Studio: estimate custom web, iOS & Android app costs in GBP and track App Store & Google Play launch tasks.';
const pageUrl = absoluteUrl('/tools/');

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/tools/' },
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    title,
    description,
    url: '/tools/',
    siteName: SITE_NAME,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Free UK App and Website Planning Tools — M.A. Studio',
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

const tools = [
  {
    slug: 'app-cost-calculator',
    number: '01',
    icon: <Calculator size={20} aria-hidden="true" />,
    eyebrow: 'Budget & scope estimator',
    title: 'UK App & Web App Cost Calculator',
    description:
      'Choose your platform (bespoke website, web app, iOS, Android or multi-platform), user roles, payments and integrations to get an honest GBP range, estimated timeline and ready-to-send project brief.',
    highlights: [
      'Mapped to real UK tiers (£500 websites, £2,500+ web apps)',
      'Includes optional hosting, domain and store-fee breakdown',
      'No email gate — copy or email your scope in one click',
    ],
    cta: 'Open cost calculator',
  },
  {
    slug: 'app-launch-checklist',
    number: '02',
    icon: <ClipboardCheck size={20} aria-hidden="true" />,
    eyebrow: 'iOS & Android release tracker',
    title: 'App Store & Google Play Launch Tracker',
    description:
      'Track every founder requirement for shipping on iOS and Android — Apple Developer (£79/yr), D-U-N-S company setup, TestFlight, Play Console closed testing, privacy policies and store review.',
    highlights: [
      'Filter by iOS, Android, or both platforms',
      'Saves progress locally in your browser automatically',
      'Copy remaining tasks as a plain-text launch list',
    ],
    cta: 'Open launch tracker',
  },
  {
    slug: 'software-roi-calculator',
    number: '03',
    icon: <TrendingUp size={20} aria-hidden="true" />,
    eyebrow: 'Operations payback calculator',
    title: 'Spreadsheet vs. Custom Software ROI Calculator',
    description:
      'Measure the real annual staff cost of running operations in shared Excel or Google Sheets and calculate payback period vs. a bespoke internal web app.',
    highlights: [
      'Switch between £ GBP and $ USD live',
      'Calculates payback months and 3-year net ROI',
      'Pre-fills your free mockup request in one click',
    ],
    cta: 'Calculate spreadsheet ROI',
  },
  {
    slug: 'saas-vs-custom-calculator',
    number: '04',
    icon: <Wallet size={20} aria-hidden="true" />,
    eyebrow: 'Build vs. buy calculator',
    title: 'SaaS Per-Seat vs. Owned Software Calculator',
    description:
      'Compare 3-year per-seat SaaS subscription rent (including annual vendor price hikes) against owning a bespoke internal web app with £0 seat fees.',
    highlights: [
      'Finds your exact break-even month up to 5 years',
      'Models annual SaaS price increases automatically',
      'Zero email gate — copy or send your 3-year comparison',
    ],
    cta: 'Compare SaaS vs. custom',
  },
  {
    slug: 'app-store-rejection-checker',
    number: '05',
    icon: <ShieldAlert size={20} aria-hidden="true" />,
    eyebrow: 'Pre-submission risk audit',
    title: 'App Store & Google Play Rejection Risk Checker',
    description:
      'Browser-based audit of the 15 most common Apple App Review and Google Play rejection blockers — built alongside our open-source StoreVet CLI.',
    highlights: [
      'Covers PrivacyInfo.xcprivacy, 5.1.1(v), IAP & targetSdk 35+',
      'Instant readiness score and remaining blocker list',
      'Pairs with npx storevet . for automated repo scanning',
    ],
    cta: 'Check rejection risks',
  },
  {
    slug: 'mvp-timeline-estimator',
    number: '06',
    icon: <CalendarClock size={20} aria-hidden="true" />,
    eyebrow: 'Week-by-week schedule planner',
    title: 'MVP Scope & Launch Timeline Estimator',
    description:
      'Estimate realistic week-by-week launch timelines for web portals, iOS apps and Android builds — comparing direct founder-led delivery vs. agency schedules.',
    highlights: [
      'Generates a 4-stage milestone roadmap instantly',
      'Factors in auth, billing, integrations and store review',
      'Send your milestone plan directly for a free mockup',
    ],
    cta: 'Estimate launch timeline',
  },
];

const toolsJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: title,
      description,
      inLanguage: 'en-GB',
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': ORGANIZATION_ID },
      mainEntity: { '@id': `${pageUrl}#tools` },
      breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
    },
    {
      '@type': 'ItemList',
      '@id': `${pageUrl}#tools`,
      name: 'M.A. Studio free UK planning tools',
      itemListElement: tools.map((tool, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'WebApplication',
          '@id': `${absoluteUrl(`/tools/${tool.slug}/`)}#tool`,
          name: tool.title,
          description: tool.description,
          url: absoluteUrl(`/tools/${tool.slug}/`),
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'All',
          isAccessibleForFree: true,
          creator: { '@id': PERSON_ID },
        },
      })),
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
        { '@type': 'ListItem', position: 2, name: 'Tools', item: pageUrl },
      ],
    },
  ],
};

export default function ToolsPage() {
  return (
    <div className="min-h-[100dvh] bg-paper text-ink">
      <JsonLd data={toolsJsonLd} />
      <Navigation />
      <main id="main" tabIndex={-1} className="outline-none">
        <header className="page-gutter border-b border-ink pb-16 pt-14 sm:pb-20 sm:pt-20 lg:pb-24 lg:pt-24">
          <div className="mx-auto max-w-7xl">
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center gap-2 text-sm text-muted">
                <li>
                  <Link className="border-b border-line hover:border-accent hover:text-accent" href="/">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">Tools</li>
              </ol>
            </nav>

            <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <p className="section-label text-accent">Free interactive tools</p>
              </div>
              <div className="lg:col-span-8">
                <h1 className="max-w-5xl text-4xl font-semibold leading-[1.06] tracking-[-0.055em] text-ink sm:text-6xl lg:text-7xl xl:text-8xl">
                  Plan your app budget and store launch.
                </h1>
                <p className="mt-7 max-w-3xl text-lg leading-8 text-muted sm:text-xl">
                  Practical, no-signup UK tools built by Matthew Alden to help founders and small businesses scope custom web, iOS and Android projects clearly before spending a penny.
                </p>
              </div>
            </div>
          </div>
        </header>

        <section aria-labelledby="tools-list-heading" className="page-gutter py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <h2 id="tools-list-heading" className="sr-only">
              Available free tools
            </h2>
            <div className="grid gap-8 lg:grid-cols-2">
              {tools.map((tool) => (
                <article
                  key={tool.slug}
                  className="flex flex-col border border-ink bg-paper-light p-7 sm:p-10"
                >
                  <div className="flex items-center justify-between text-accent">
                    {tool.icon}
                    <span className="font-mono text-xs text-muted">{tool.number}</span>
                  </div>
                  <p className="section-label mt-6 text-muted">{tool.eyebrow}</p>
                  <h3 className="mt-3 text-3xl font-semibold tracking-[-0.035em] text-ink sm:text-4xl">
                    <Link
                      href={`/tools/${tool.slug}/`}
                      className="transition-colors hover:text-accent"
                    >
                      {tool.title}
                    </Link>
                  </h3>
                  <p className="mt-4 text-base leading-7 text-muted">{tool.description}</p>
                  <ul className="mt-6 space-y-2 border-t border-line pt-5 text-sm leading-6 text-ink">
                    {tool.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent" aria-hidden="true" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/tools/${tool.slug}/`}
                    className="mt-8 inline-flex min-h-12 w-fit items-center gap-2 bg-ink px-6 text-sm font-semibold text-paper-light transition-colors hover:bg-accent"
                  >
                    {tool.cta}
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="page-gutter border-t border-line bg-paper-deep py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="section-label text-accent">Go deeper</p>
            </div>
            <div className="lg:col-span-8">
              <h2 className="text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
                Prefer to read the full UK buyer guides?
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
                Compare custom web apps vs mobile apps, bespoke websites vs DIY builders, and technical SEO checklists in plain English.
              </p>
              <div className="mt-7 flex flex-wrap gap-4">
                <Link
                  href="/guides/"
                  className="inline-flex min-h-12 items-center gap-2 bg-ink px-6 text-sm font-semibold text-paper-light transition-colors hover:bg-accent"
                >
                  Explore UK guides
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link
                  href="/services/"
                  className="inline-flex min-h-12 items-center gap-2 border border-ink px-5 text-sm font-semibold text-ink transition-colors hover:bg-paper-light"
                >
                  View services &amp; pricing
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
