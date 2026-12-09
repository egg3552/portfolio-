import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight, Check, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import Navigation from '@/components/Navigation';
import TrackedLink from '@/components/TrackedLink';
import { getGuide, guides } from '@/data/guides';
import { getProject, projects } from '@/data/projects';
import { getService, services } from '@/data/services';
import { buildContactHref } from '@/lib/track';
import {
  OG_IMAGE,
  ORGANIZATION_ID,
  SITE_NAME,
  WEBSITE_ID,
  absoluteUrl,
} from '@/lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    return {};
  }

  const pagePath = `/services/${service.slug}/`;
  const image = {
    url: OG_IMAGE,
    width: 1200,
    height: 630,
    alt: `${service.shortTitle} from ${SITE_NAME}`,
  };

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: pagePath },
    openGraph: {
      type: 'website',
      locale: 'en_GB',
      title: service.metaTitle,
      description: service.metaDescription,
      url: pagePath,
      siteName: SITE_NAME,
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: service.metaTitle,
      description: service.metaDescription,
      images: [image],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    notFound();
  }

  const proofProjects = service.proofSlugs
    .map((projectSlug) => getProject(projectSlug))
    .filter((project): project is (typeof projects)[number] => Boolean(project));
  const relatedServices = service.relatedServiceSlugs
    .map((serviceSlug) => getService(serviceSlug))
    .filter((item): item is (typeof services)[number] => Boolean(item));
  const relatedGuides = service.relatedGuideSlugs
    .map((guideSlug) => getGuide(guideSlug))
    .filter((item): item is (typeof guides)[number] => Boolean(item));

  const pageUrl = absoluteUrl(`/services/${service.slug}/`);
  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: service.shortTitle,
        serviceType: service.eyebrow,
        description: service.metaDescription,
        url: pageUrl,
        provider: { '@id': ORGANIZATION_ID },
        areaServed: {
          '@type': 'Country',
          name: 'United Kingdom',
        },
        audience: {
          '@type': 'Audience',
          audienceType: service.audienceTitle,
        },
        ...(service.startingPriceGbp
          ? {
              offers: {
                '@type': 'Offer',
                price: String(service.startingPriceGbp),
                priceCurrency: 'GBP',
                url: pageUrl,
                description: service.investmentLabel,
              },
            }
          : {}),
      },
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: service.metaTitle,
        description: service.metaDescription,
        inLanguage: 'en-GB',
        isPartOf: { '@id': WEBSITE_ID },
        mainEntity: { '@id': `${pageUrl}#service` },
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
            item: absoluteUrl('/services/'),
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: service.shortTitle,
            item: pageUrl,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: service.faqs.map((faq) => ({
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

  return (
    <div className="min-h-[100dvh] bg-paper text-ink">
      <JsonLd data={serviceJsonLd} />
      <Navigation />
      <main id="main" tabIndex={-1} className="outline-none">
        <header className="page-gutter border-b border-ink pb-16 pt-14 sm:pb-20 sm:pt-20 lg:pb-24 lg:pt-24">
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
                  <Link className="border-b border-line hover:border-accent hover:text-accent" href="/services/">
                    Services
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">{service.shortTitle}</li>
              </ol>
            </nav>

            <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <p className="section-label text-accent">{service.eyebrow}</p>
              </div>
              <div className="lg:col-span-8">
                <h1 className="max-w-5xl text-4xl font-semibold leading-[1.06] tracking-[-0.055em] text-ink sm:text-6xl lg:text-7xl xl:text-8xl">
                  {service.title}
                </h1>
                <p className="mt-7 max-w-3xl text-lg leading-8 text-muted sm:text-xl">
                  {service.introduction}
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <TrackedLink
                    href={buildContactHref({
                      intent: 'mockup',
                      pkg:
                        service.slug === 'ios-app-development' || service.slug === 'android-app-development'
                          ? 'Custom iOS or Android mobile app'
                          : 'Internal web portal / operations tool',
                    })}
                    eventProps={{ location: 'service_hero', service: service.slug, intent: 'mockup' }}
                    className="inline-flex min-h-12 items-center gap-2 bg-ink px-6 text-sm font-semibold text-paper-light transition-colors hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
                  >
                    Request a free mockup
                    <ArrowRight size={16} aria-hidden="true" />
                  </TrackedLink>
                  <Link
                    href="/services/"
                    className="inline-flex min-h-12 items-center gap-2 border border-ink px-5 text-sm font-semibold text-ink transition-colors hover:bg-paper-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
                  >
                    <ArrowLeft size={16} aria-hidden="true" />
                    All services
                  </Link>
                </div>

                <div
                  id="direct-answer"
                  className="mt-10 max-w-3xl border-l-2 border-accent bg-paper-light p-5 sm:p-6"
                >
                  <p className="section-label text-accent">Quick summary</p>
                  <p className="mt-2.5 text-sm font-medium leading-7 text-ink sm:text-base">
                    {service.directAnswer}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <section aria-labelledby="service-fit-heading" className="page-gutter py-16 sm:py-20 lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="section-label text-accent">Where it fits</p>
              <h2 id="service-fit-heading" className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
                {service.audienceTitle}
              </h2>
              <p className="mt-5 max-w-sm text-base leading-7 text-muted">
                {service.audienceDescription}
              </p>
            </div>
            <div className="lg:col-span-8">
              <h3 className="section-label border-b border-ink pb-4 text-muted">Intended outcomes</h3>
              <ul className="grid sm:grid-cols-2">
                {service.outcomes.map((outcome) => (
                  <li key={outcome} className="flex gap-3 border-b border-line py-5 text-sm leading-6 text-ink sm:odd:pr-6 sm:even:border-l sm:even:pl-6">
                    <Check size={17} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section aria-labelledby="service-includes-heading" className="page-gutter border-y border-ink bg-ink py-16 text-paper sm:py-20 lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="section-label text-accent-light">What is included</p>
            </div>
            <div className="lg:col-span-8">
              <h2 id="service-includes-heading" className="max-w-4xl text-4xl font-semibold tracking-[-0.045em] text-paper-light sm:text-5xl">
                A defined deliverable, not an open-ended promise.
              </h2>
              <ul className="mt-10 border-t border-paper/25">
                {service.deliverables.map((deliverable, index) => (
                  <li key={deliverable} className="grid grid-cols-[2rem_1fr] gap-4 border-b border-paper/20 py-5 text-sm leading-6 text-paper/75">
                    <span className="font-mono text-xs text-accent-light">{String(index + 1).padStart(2, '0')}</span>
                    <span>{deliverable}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section aria-labelledby="service-process-heading" className="page-gutter py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <p className="section-label text-accent">Delivery process</p>
              </div>
              <div className="lg:col-span-8">
                <h2 id="service-process-heading" className="max-w-4xl text-4xl font-semibold tracking-[-0.045em] text-ink sm:text-5xl">
                  From a clear brief to a verified release.
                </h2>
              </div>
            </div>
            <ol className="mt-12 grid border-t border-ink lg:grid-cols-4">
              {service.process.map((step, index) => (
                <li key={step.title} className="border-b border-line py-7 lg:border-b-0 lg:border-r lg:px-7 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0">
                  <p className="font-mono text-xs text-accent">{String(index + 1).padStart(2, '0')}</p>
                  <h3 className="mt-5 text-xl font-semibold tracking-[-0.02em] text-ink">{step.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {service.deepDive && (
          <section aria-labelledby="service-deepdive-heading" className="page-gutter border-t border-line bg-paper-light py-16 sm:py-20 lg:py-24">
            <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <p className="section-label text-accent">{service.deepDive.eyebrow}</p>
                <h2 id="service-deepdive-heading" className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
                  {service.deepDive.heading}
                </h2>
              </div>
              <div className="lg:col-span-8">
                <div className="space-y-5">
                  {service.deepDive.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="max-w-3xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
                      {paragraph}
                    </p>
                  ))}
                </div>
                <div className="mt-10 grid gap-8 border-t border-ink pt-8 sm:grid-cols-2">
                  {service.deepDive.points.map((point) => (
                    <div key={point.title} className="border-b border-line pb-6 sm:border-b-0 sm:pb-0">
                      <h3 className="text-lg font-semibold tracking-[-0.02em] text-ink">{point.title}</h3>
                      <p className="mt-2.5 text-sm leading-6 text-muted">{point.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        <section aria-labelledby="service-proof-heading" className="page-gutter border-y border-line bg-paper-deep py-16 sm:py-20 lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="section-label text-accent">Relevant work</p>
              <h2 id="service-proof-heading" className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
                Inspect the project context.
              </h2>
            </div>
            <div className="lg:col-span-8">
              {proofProjects.map((project) => (
                <article key={project.slug} className="border-t border-ink py-7 first:border-t-0 first:pt-0">
                  <p className="section-label text-muted">{project.contextLabel}</p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-4 max-w-2xl text-sm leading-6 text-muted">{project.summary}</p>
                  <Link
                    href={`/work/${project.slug}/`}
                    className="mt-5 inline-flex min-h-11 items-center gap-2 border-b border-ink text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
                  >
                    Read case study
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="service-investment-heading" className="page-gutter py-16 sm:py-20 lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="section-label text-accent">Investment and boundaries</p>
            </div>
            <div className="lg:col-span-8">
              <h2 id="service-investment-heading" className="text-4xl font-semibold tracking-[-0.045em] text-ink sm:text-5xl">
                {service.investmentLabel}
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-7 text-muted">
                {service.investmentDescription}
              </p>
              <p className="mt-7 max-w-3xl border-l-2 border-accent pl-5 text-sm leading-6 text-muted">
                {service.boundaryNote}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/tools/app-cost-calculator/"
                  className="inline-flex min-h-12 items-center gap-2 border border-ink px-5 text-sm font-semibold text-ink transition-colors hover:bg-paper-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
                >
                  Estimate with UK Cost Calculator
                </Link>
                {(service.slug === 'ios-app-development' || service.slug === 'android-app-development') && (
                  <>
                    <Link
                      href="/tools/app-launch-checklist/"
                      className="inline-flex min-h-12 items-center gap-2 border border-line px-5 text-sm font-semibold text-ink transition-colors hover:border-ink hover:bg-paper-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
                    >
                      App Store Launch Tracker
                    </Link>
                    <Link
                      href="/work/storevet/"
                      className="inline-flex min-h-12 items-center gap-2 border border-line px-5 text-sm font-semibold text-ink transition-colors hover:border-ink hover:bg-paper-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
                    >
                      StoreVet Case Study
                    </Link>
                  </>
                )}
                <TrackedLink
                  href={buildContactHref({
                    intent: 'mockup',
                    pkg:
                      service.slug === 'ios-app-development' || service.slug === 'android-app-development'
                        ? 'Custom iOS or Android mobile app'
                        : 'Internal web portal / operations tool',
                  })}
                  eventProps={{ location: 'service_investment', service: service.slug, intent: 'mockup' }}
                  className="inline-flex min-h-12 items-center gap-2 bg-ink px-6 text-sm font-semibold text-paper-light transition-colors hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
                >
                  Request a free mockup
                  <ArrowRight size={16} aria-hidden="true" />
                </TrackedLink>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="service-faq-heading" className="page-gutter border-t border-line bg-paper-light py-16 sm:py-20 lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="section-label text-accent">Common questions</p>
              <h2 id="service-faq-heading" className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
                {service.shortTitle} FAQs
              </h2>
            </div>
            <div className="lg:col-span-8">
              <div className="border-t border-ink">
                {service.faqs.map((faq) => (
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

        <section aria-labelledby="service-related-heading" className="page-gutter border-t border-line bg-paper-deep py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="section-label text-accent">Explore further</p>
              <h2 id="service-related-heading" className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-ink">
                Related services &amp; guides
              </h2>
            </div>
            <div className="grid gap-10 lg:col-span-8 sm:grid-cols-2">
              <div>
                <h3 className="section-label border-b border-ink pb-3 text-muted">Complementary services</h3>
                <ul className="mt-4 space-y-4">
                  {relatedServices.map((rel) => (
                    <li key={rel.slug} className="border-b border-line pb-4 last:border-b-0">
                      <Link
                        href={`/services/${rel.slug}/`}
                        className="inline-flex min-h-11 items-center gap-2 text-base font-semibold text-ink transition-colors hover:text-accent"
                      >
                        {rel.shortTitle}
                        <ArrowRight size={15} aria-hidden="true" />
                      </Link>
                      <p className="mt-1 text-xs text-muted">{rel.investmentLabel}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="section-label border-b border-ink pb-3 text-muted">UK buyer guides</h3>
                <ul className="mt-4 space-y-4">
                  {relatedGuides.map((guide) => (
                    <li key={guide.slug} className="border-b border-line pb-4 last:border-b-0">
                      <Link
                        href={`/guides/${guide.slug}/`}
                        className="inline-flex min-h-11 items-center gap-2 text-base font-semibold text-ink transition-colors hover:text-accent"
                      >
                        {guide.title}
                        <ArrowRight size={15} aria-hidden="true" />
                      </Link>
                      <p className="mt-1 text-xs text-muted">{guide.readingTime}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
