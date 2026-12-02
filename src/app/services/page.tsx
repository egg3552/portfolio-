import type { Metadata } from 'next';
import { ArrowRight, Check } from 'lucide-react';
import Link from 'next/link';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import Navigation from '@/components/Navigation';
import { services } from '@/data/services';
import {
  OG_IMAGE,
  ORGANIZATION_ID,
  SITE_NAME,
  WEBSITE_ID,
  absoluteUrl,
} from '@/lib/site';

const title = 'App & Web Development Services UK';
const description =
  'Explore M.A. Studio UK development services: custom web apps from £2,500, iOS & Android mobile apps, £500 bespoke business websites and tailored SEO.';
const pageUrl = absoluteUrl('/services/');

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/services/' },
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    title,
    description,
    url: '/services/',
    siteName: SITE_NAME,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'M.A. Studio web, iOS and Android app development services UK',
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

const servicesJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: title,
      description,
      inLanguage: 'en-GB',
      isPartOf: { '@id': WEBSITE_ID },
      about: services.map((service) => ({
        '@id': `${absoluteUrl(`/services/${service.slug}/`)}#service`,
      })),
      breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
    },
    {
      '@type': 'ItemList',
      '@id': `${pageUrl}#services`,
      name: 'M.A. Studio services',
      itemListElement: services.map((service, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'Service',
          '@id': `${absoluteUrl(`/services/${service.slug}/`)}#service`,
          name: service.shortTitle,
          description: service.metaDescription,
          url: absoluteUrl(`/services/${service.slug}/`),
          provider: { '@id': ORGANIZATION_ID },
          areaServed: {
            '@type': 'Country',
            name: 'United Kingdom',
          },
          ...(service.startingPriceGbp
            ? {
                offers: {
                  '@type': 'Offer',
                  price: String(service.startingPriceGbp),
                  priceCurrency: 'GBP',
                  url: absoluteUrl(`/services/${service.slug}/`),
                },
              }
            : {}),
        },
      })),
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: absoluteUrl('/'),
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Services',
          item: pageUrl,
        },
      ],
    },
  ],
};

export default function ServicesPage() {
  return (
    <div className="min-h-[100dvh] bg-paper text-ink">
      <JsonLd data={servicesJsonLd} />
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
                <li aria-current="page">Services</li>
              </ol>
            </nav>
            <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <p className="section-label text-accent">M.A. Studio services</p>
              </div>
              <div className="lg:col-span-8">
                <h1 className="max-w-5xl text-4xl font-semibold leading-[1.06] tracking-[-0.055em] text-ink sm:text-6xl lg:text-7xl xl:text-8xl">
                  Custom apps for web, iOS and Android.
                </h1>
                <p className="mt-7 max-w-3xl text-lg leading-8 text-muted sm:text-xl">
                  Explore development for the platforms your customers and team use. Bespoke websites and search optimisation are also available for the public side of your business.
                </p>
              </div>
            </div>
          </div>
        </header>

        <section aria-labelledby="services-list-heading" className="page-gutter py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <p className="section-label text-accent">Choose the right scope</p>
                <h2 id="services-list-heading" className="mt-4 max-w-sm text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
                  Start with the business need.
                </h2>
                <p className="mt-5 max-w-sm text-sm leading-6 text-muted">
                  Still comparing options? Read our{' '}
                  <Link href="/guides/web-app-vs-mobile-app-for-small-business/" className="font-semibold text-ink underline underline-offset-4 hover:text-accent">
                    web app vs mobile app guide
                  </Link>{' '}
                  or inspect{' '}
                  <Link href="/work/" className="font-semibold text-ink underline underline-offset-4 hover:text-accent">
                    live case studies
                  </Link>
                  .
                </p>
              </div>
              <div className="lg:col-span-8">
                {services.map((service, index) => (
                  <article key={service.slug} className="border-t border-ink py-8 first:border-t-0 first:pt-0 sm:py-10">
                    <div className="grid gap-5 sm:grid-cols-[3rem_1fr]">
                      <p className="font-mono text-xs text-accent">{String(index + 1).padStart(2, '0')}</p>
                      <div>
                        <div className="flex flex-wrap items-baseline justify-between gap-3">
                          <h3 className="text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
                            {service.shortTitle}
                          </h3>
                          <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-accent">
                            {service.investmentLabel}
                          </span>
                        </div>
                        <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
                          {service.introduction}
                        </p>
                        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                          {service.outcomes.slice(0, 2).map((outcome) => (
                            <li key={outcome} className="flex gap-3 text-sm leading-6 text-ink">
                              <Check size={16} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                              <span>{outcome}</span>
                            </li>
                          ))}
                        </ul>
                        <Link
                          href={`/services/${service.slug}/`}
                          className="mt-7 inline-flex min-h-11 items-center gap-2 border-b border-ink text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
                        >
                          Explore {service.shortTitle.toLowerCase()}
                          <ArrowRight size={16} aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="service-principles-heading" className="page-gutter border-y border-ink bg-ink py-16 text-paper sm:py-20 lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="section-label text-accent-light">Shared principles</p>
            </div>
            <div className="lg:col-span-8">
              <h2 id="service-principles-heading" className="max-w-4xl text-4xl font-semibold tracking-[-0.045em] text-paper-light sm:text-5xl">
                Clear scope, working delivery and ownership without lock-in.
              </h2>
              <div className="mt-10 grid gap-8 border-t border-paper/25 pt-8 sm:grid-cols-3">
                <div>
                  <h3 className="font-semibold text-paper-light">Bespoke by default</h3>
                  <p className="mt-3 text-sm leading-6 text-paper/65">Design and functionality follow the agreed product rather than a pre-built theme.</p>
                </div>
                <div>
                  <h3 className="font-semibold text-paper-light">Verified before handover</h3>
                  <p className="mt-3 text-sm leading-6 text-paper/65">Responsive behaviour, important workflows and production output are checked against the scope.</p>
                </div>
                <div>
                  <h3 className="font-semibold text-paper-light">Transferable delivery</h3>
                  <p className="mt-3 text-sm leading-6 text-paper/65">Custom project code transfers after final payment, while hosting remains optional.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="page-gutter bg-paper-deep py-16 sm:py-20 lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="section-label text-accent">Next step</p>
            </div>
            <div className="lg:col-span-8">
              <h2 className="max-w-4xl text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-5xl">
                Not sure which scope fits?
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-7 text-muted">
                Describe the problem, budget range and ideal launch date. Tell me who will use the app and what they need to get done.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/#contact"
                  className="inline-flex min-h-12 items-center gap-2 bg-ink px-6 text-sm font-semibold text-paper-light transition-colors hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
                >
                  Start a project
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link
                  href="/guides/"
                  className="inline-flex min-h-12 items-center gap-2 border border-ink px-5 text-sm font-semibold text-ink transition-colors hover:bg-paper-light"
                >
                  Read UK pricing &amp; scope guides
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
