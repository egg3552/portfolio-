import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import Navigation from '@/components/Navigation';
import { getProject, projects } from '@/data/projects';
import { getService, services } from '@/data/services';
import {
  ORGANIZATION_ID,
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
    url: '/og-ma-studio-green.png',
    width: 1200,
    height: 630,
    alt: `${service.shortTitle} from M.A. Studio`,
  };

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: pagePath },
    openGraph: {
      type: 'website',
      title: service.metaTitle,
      description: service.metaDescription,
      url: pagePath,
      siteName: 'M.A. Studio',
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
                  <Link
                    href="/#contact"
                    className="inline-flex min-h-12 items-center gap-2 bg-ink px-6 text-sm font-semibold text-paper-light transition-colors hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
                  >
                    Start a project
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                  <Link
                    href="/services/"
                    className="inline-flex min-h-12 items-center gap-2 border border-ink px-5 text-sm font-semibold text-ink transition-colors hover:bg-paper-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
                  >
                    <ArrowLeft size={16} aria-hidden="true" />
                    All services
                  </Link>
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
                <article key={project.slug} className="border-t border-ink py-7 first:pt-0 first:border-t-0">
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
                  href="/#pricing"
                  className="inline-flex min-h-12 items-center gap-2 border border-ink px-5 text-sm font-semibold text-ink transition-colors hover:bg-paper-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
                >
                  See all pricing
                </Link>
                <Link
                  href="/#contact"
                  className="inline-flex min-h-12 items-center gap-2 bg-ink px-6 text-sm font-semibold text-paper-light transition-colors hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
                >
                  Discuss a project
                  <ArrowRight size={16} aria-hidden="true" />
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
