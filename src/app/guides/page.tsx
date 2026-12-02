import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import Navigation from '@/components/Navigation';
import { guides } from '@/data/guides';
import {
  OG_IMAGE,
  ORGANIZATION_ID,
  PERSON_ID,
  SITE_NAME,
  WEBSITE_ID,
  absoluteUrl,
} from '@/lib/site';

const title = 'UK App & Website Development Guides';
const description =
  'Practical UK guides on custom web app costs, iOS & Android app budgets, web vs mobile strategy, bespoke websites vs builders and technical SEO.';
const pageUrl = absoluteUrl('/guides/');

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/guides/' },
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    title,
    description,
    url: '/guides/',
    siteName: SITE_NAME,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'M.A. Studio UK app and website development guides',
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

const guidesJsonLd = {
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
      mainEntity: { '@id': `${pageUrl}#guides` },
      breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
    },
    {
      '@type': 'ItemList',
      '@id': `${pageUrl}#guides`,
      name: 'M.A. Studio UK development guides',
      itemListElement: guides.map((guide, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'Article',
          '@id': `${absoluteUrl(`/guides/${guide.slug}/`)}#article`,
          headline: guide.title,
          description: guide.metaDescription,
          url: absoluteUrl(`/guides/${guide.slug}/`),
          datePublished: guide.publishedAt,
          dateModified: guide.updatedAt,
          author: { '@id': PERSON_ID },
          publisher: { '@id': ORGANIZATION_ID },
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
          name: 'Guides',
          item: pageUrl,
        },
      ],
    },
  ],
};

export default function GuidesPage() {
  return (
    <div className="min-h-[100dvh] bg-paper text-ink">
      <JsonLd data={guidesJsonLd} />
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
                <li aria-current="page">Guides</li>
              </ol>
            </nav>
            <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <p className="section-label text-accent">Buyer &amp; technical guides</p>
              </div>
              <div className="lg:col-span-8">
                <h1 className="max-w-5xl text-4xl font-semibold leading-[1.06] tracking-[-0.055em] text-ink sm:text-6xl lg:text-7xl xl:text-8xl">
                  Plain-English UK guides for scoping apps and websites.
                </h1>
                <p className="mt-7 max-w-3xl text-lg leading-8 text-muted sm:text-xl">
                  Honest answers on UK development costs, choosing between web and mobile platforms, avoiding website-builder lock-in, and building strong technical SEO foundations.
                </p>
              </div>
            </div>
          </div>
        </header>

        <section aria-labelledby="guides-list-heading" className="page-gutter py-16 sm:py-20 lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="section-label text-accent">Start here</p>
              <h2 id="guides-list-heading" className="mt-4 max-w-sm text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
                Make clearer product decisions before you spend.
              </h2>
            </div>
            <div className="lg:col-span-8">
              {guides.map((guide, index) => (
                <article
                  key={guide.slug}
                  className="border-t border-ink py-8 first:border-t-0 first:pt-0 sm:py-10"
                >
                  <div className="grid gap-5 sm:grid-cols-[3rem_1fr]">
                    <p className="font-mono text-xs text-accent">
                      {String(index + 1).padStart(2, '0')}
                    </p>
                    <div>
                      <p className="section-label text-muted">
                        {guide.eyebrow} · {guide.readingTime}
                      </p>
                      <h3 className="mt-3 text-2xl font-semibold tracking-[-0.035em] text-ink sm:text-4xl">
                        <Link
                          href={`/guides/${guide.slug}/`}
                          className="transition-colors hover:text-accent"
                        >
                          {guide.title}
                        </Link>
                      </h3>
                      <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
                        {guide.summary}
                      </p>
                      <Link
                        href={`/guides/${guide.slug}/`}
                        className="mt-6 inline-flex min-h-11 items-center gap-2 border-b border-ink text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
                      >
                        Read guide
                        <ArrowRight size={16} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="page-gutter border-t border-line bg-paper-deep py-16 sm:py-20 lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="section-label text-accent">Need a direct answer?</p>
            </div>
            <div className="lg:col-span-8">
              <h2 className="max-w-4xl text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-5xl">
                Send your brief for a written UK scope and quote.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-7 text-muted">
                Tell me what your users need to do, your rough budget range and ideal launch date.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/#contact"
                  className="inline-flex min-h-12 items-center gap-2 bg-ink px-6 text-sm font-semibold text-paper-light transition-colors hover:bg-accent"
                >
                  Start a project
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link
                  href="/services/"
                  className="inline-flex min-h-12 items-center gap-2 border border-ink px-5 text-sm font-semibold text-ink transition-colors hover:bg-paper-light"
                >
                  Explore services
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
