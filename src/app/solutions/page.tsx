import type { Metadata } from 'next';
import { ArrowRight, Check } from 'lucide-react';
import Link from 'next/link';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import Navigation from '@/components/Navigation';
import { solutions } from '@/data/solutions';
import {
  OG_IMAGE,
  ORGANIZATION_ID,
  SITE_NAME,
  WEBSITE_ID,
  absoluteUrl,
} from '@/lib/site';

const title = 'UK Industry & Use-Case Web Solutions';
const description =
  'Explore bespoke UK development solutions for customer portals, booking systems, startup MVPs, accountancy firms, solicitors and independent cafés.';
const pageUrl = absoluteUrl('/solutions/');

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/solutions/' },
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    title,
    description,
    url: '/solutions/',
    siteName: SITE_NAME,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'M.A. Studio UK industry and use-case web solutions',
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

const solutionsJsonLd = {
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
      mainEntity: { '@id': `${pageUrl}#solutions` },
      breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
    },
    {
      '@type': 'ItemList',
      '@id': `${pageUrl}#solutions`,
      name: 'M.A. Studio UK use-case and sector solutions',
      itemListElement: solutions.map((solution, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'Service',
          '@id': `${absoluteUrl(`/solutions/${solution.slug}/`)}#service`,
          name: solution.shortTitle,
          description: solution.metaDescription,
          url: absoluteUrl(`/solutions/${solution.slug}/`),
          provider: { '@id': ORGANIZATION_ID },
          areaServed: { '@type': 'Country', name: 'United Kingdom' },
          offers: {
            '@type': 'Offer',
            price: String(solution.startingPriceGbp),
            priceCurrency: 'GBP',
          },
        },
      })),
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
        { '@type': 'ListItem', position: 2, name: 'Solutions', item: pageUrl },
      ],
    },
  ],
};

export default function SolutionsPage() {
  const appSolutions = solutions.filter((s) => s.serviceSlug === 'web-app-development');
  const websiteSolutions = solutions.filter((s) => s.serviceSlug === 'bespoke-websites');

  return (
    <div className="min-h-[100dvh] bg-paper text-ink">
      <JsonLd data={solutionsJsonLd} />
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
                <li aria-current="page">Solutions</li>
              </ol>
            </nav>

            <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <p className="section-label text-accent">By use case &amp; UK sector</p>
              </div>
              <div className="lg:col-span-8">
                <h1 className="max-w-5xl text-4xl font-semibold leading-[1.06] tracking-[-0.055em] text-ink sm:text-6xl lg:text-7xl xl:text-8xl">
                  Built around what your business actually needs.
                </h1>
                <p className="mt-7 max-w-3xl text-lg leading-8 text-muted sm:text-xl">
                  Explore practical scopes for customer portals, bespoke booking systems, startup MVPs and industry-specific UK websites — each backed by inspectable live work.
                </p>
              </div>
            </div>
          </div>
        </header>

        <section aria-labelledby="app-solutions-heading" className="page-gutter py-16 sm:py-20 lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="section-label text-accent">Custom software</p>
              <h2 id="app-solutions-heading" className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
                Portals, bookings &amp; startup MVPs
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-6 text-muted">
                Full-stack web and mobile products starting from £2,500 with full custom-code ownership.
              </p>
            </div>
            <div className="lg:col-span-8">
              {appSolutions.map((solution, index) => (
                <article key={solution.slug} className="border-t border-ink py-8 first:border-t-0 first:pt-0 sm:py-10">
                  <div className="grid gap-5 sm:grid-cols-[3rem_1fr]">
                    <p className="font-mono text-xs text-accent">{String(index + 1).padStart(2, '0')}</p>
                    <div>
                      <div className="flex flex-wrap items-baseline justify-between gap-3">
                        <h3 className="text-2xl font-semibold tracking-[-0.035em] text-ink sm:text-3xl">
                          <Link href={`/solutions/${solution.slug}/`} className="transition-colors hover:text-accent">
                            {solution.shortTitle}
                          </Link>
                        </h3>
                        <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-accent">
                          {solution.investmentLabel}
                        </span>
                      </div>
                      <p className="mt-3 max-w-2xl text-base leading-7 text-muted">{solution.introduction}</p>
                      <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                        {solution.includedFeatures.slice(0, 2).map((item) => (
                          <li key={item} className="flex gap-2.5 text-sm leading-6 text-ink">
                            <Check size={15} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      <Link
                        href={`/solutions/${solution.slug}/`}
                        className="mt-6 inline-flex min-h-11 items-center gap-2 border-b border-ink text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                      >
                        Explore {solution.shortTitle.toLowerCase()}
                        <ArrowRight size={15} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="sector-websites-heading"
          className="page-gutter border-y border-line bg-paper-light py-16 sm:py-20 lg:py-24"
        >
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="section-label text-accent">UK sector websites</p>
              <h2 id="sector-websites-heading" className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
                Bespoke £500 websites by sector
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-6 text-muted">
                Custom-coded, fast-loading business websites with tailored UK SEO and zero platform lock-in.
              </p>
            </div>
            <div className="lg:col-span-8">
              {websiteSolutions.map((solution, index) => (
                <article key={solution.slug} className="border-t border-ink py-8 first:border-t-0 first:pt-0 sm:py-10">
                  <div className="grid gap-5 sm:grid-cols-[3rem_1fr]">
                    <p className="font-mono text-xs text-accent">
                      {String(appSolutions.length + index + 1).padStart(2, '0')}
                    </p>
                    <div>
                      <div className="flex flex-wrap items-baseline justify-between gap-3">
                        <h3 className="text-2xl font-semibold tracking-[-0.035em] text-ink sm:text-3xl">
                          <Link href={`/solutions/${solution.slug}/`} className="transition-colors hover:text-accent">
                            {solution.shortTitle}
                          </Link>
                        </h3>
                        <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-accent">
                          {solution.investmentLabel}
                        </span>
                      </div>
                      <p className="mt-3 max-w-2xl text-base leading-7 text-muted">{solution.introduction}</p>
                      <Link
                        href={`/solutions/${solution.slug}/`}
                        className="mt-6 inline-flex min-h-11 items-center gap-2 border-b border-ink text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                      >
                        Explore {solution.shortTitle.toLowerCase()}
                        <ArrowRight size={15} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="page-gutter bg-paper-deep py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="section-label text-accent">Estimate your scope</p>
            </div>
            <div className="lg:col-span-8">
              <h2 className="text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-5xl">
                Build a quick GBP estimate before requesting a quote.
              </h2>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/tools/app-cost-calculator/"
                  className="inline-flex min-h-12 items-center gap-2 bg-ink px-6 text-sm font-semibold text-paper-light transition-colors hover:bg-accent"
                >
                  Open UK Cost Calculator
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link
                  href="/#contact"
                  className="inline-flex min-h-12 items-center gap-2 border border-ink px-5 text-sm font-semibold text-ink transition-colors hover:bg-paper-light"
                >
                  Send a project brief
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
