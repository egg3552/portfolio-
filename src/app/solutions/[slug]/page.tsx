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
import { getSolution, solutions } from '@/data/solutions';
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
  return solutions.map((solution) => ({ slug: solution.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolution(slug);

  if (!solution) {
    return {};
  }

  const pagePath = `/solutions/${solution.slug}/`;
  const image = {
    url: OG_IMAGE,
    width: 1200,
    height: 630,
    alt: `${solution.shortTitle} — ${SITE_NAME}`,
  };

  return {
    title: solution.metaTitle,
    description: solution.metaDescription,
    alternates: { canonical: pagePath },
    openGraph: {
      type: 'website',
      locale: 'en_GB',
      title: solution.metaTitle,
      description: solution.metaDescription,
      url: pagePath,
      siteName: SITE_NAME,
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: solution.metaTitle,
      description: solution.metaDescription,
      images: [image],
    },
  };
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const solution = getSolution(slug);

  if (!solution) {
    notFound();
  }

  const proofProjects = solution.proofSlugs
    .map((p) => getProject(p))
    .filter((item): item is (typeof projects)[number] => Boolean(item));
  const relatedGuides = solution.guideSlugs
    .map((g) => getGuide(g))
    .filter((item): item is (typeof guides)[number] => Boolean(item));
  const otherSolutions = solutions.filter((s) => s.slug !== solution.slug).slice(0, 3);

  const pageUrl = absoluteUrl(`/solutions/${solution.slug}/`);
  const solutionJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: solution.shortTitle,
        serviceType: solution.eyebrow,
        description: solution.metaDescription,
        url: pageUrl,
        provider: { '@id': ORGANIZATION_ID },
        areaServed: { '@type': 'Country', name: 'United Kingdom' },
        offers: {
          '@type': 'Offer',
          price: String(solution.startingPriceGbp),
          priceCurrency: 'GBP',
          url: pageUrl,
          description: solution.investmentLabel,
        },
      },
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: solution.metaTitle,
        description: solution.metaDescription,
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
          { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
          { '@type': 'ListItem', position: 2, name: 'Solutions', item: absoluteUrl('/solutions/') },
          { '@type': 'ListItem', position: 3, name: solution.shortTitle, item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: solution.faqs.map((faq) => ({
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
      <JsonLd data={solutionJsonLd} />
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
                  <Link className="border-b border-line hover:border-accent hover:text-accent" href="/solutions/">
                    Solutions
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-ink">
                  {solution.shortTitle}
                </li>
              </ol>
            </nav>

            <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <p className="section-label text-accent">{solution.eyebrow}</p>
                <p className="mt-4 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                  {solution.investmentLabel}
                </p>
              </div>
              <div className="lg:col-span-8">
                <h1 className="max-w-5xl text-4xl font-semibold leading-[1.06] tracking-[-0.055em] text-ink sm:text-6xl lg:text-7xl">
                  {solution.title}
                </h1>
                <p className="mt-7 max-w-3xl text-lg leading-8 text-muted sm:text-xl">
                  {solution.introduction}
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <TrackedLink
                    href={buildContactHref({
                      intent: 'mockup',
                      pkg: 'Internal web portal / operations tool',
                    })}
                    eventProps={{ location: 'solution_hero', solution: solution.slug, intent: 'mockup' }}
                    className="inline-flex min-h-12 items-center gap-2 bg-ink px-6 text-sm font-semibold text-paper-light transition-colors hover:bg-accent"
                  >
                    Request a free mockup
                    <ArrowRight size={16} aria-hidden="true" />
                  </TrackedLink>
                  <Link
                    href="/tools/app-cost-calculator/"
                    className="inline-flex min-h-12 items-center gap-2 border border-ink px-5 text-sm font-semibold text-ink transition-colors hover:bg-paper-light"
                  >
                    Estimate cost in GBP
                  </Link>
                  <Link
                    href="/solutions/"
                    className="inline-flex min-h-12 items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-accent"
                  >
                    <ArrowLeft size={15} aria-hidden="true" />
                    All solutions
                  </Link>
                </div>

                <div
                  id="direct-answer"
                  className="mt-10 max-w-3xl border-l-2 border-accent bg-paper-light p-5 sm:p-6"
                >
                  <p className="section-label text-accent">Quick summary</p>
                  <p className="mt-2.5 text-sm font-medium leading-7 text-ink sm:text-base">
                    {solution.directAnswer}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <section aria-labelledby="solution-problem-heading" className="page-gutter py-16 sm:py-20 lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="section-label text-accent">Commercial fit</p>
              <h2 id="solution-problem-heading" className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
                {solution.problemHeading}
              </h2>
            </div>
            <div className="lg:col-span-8">
              <p className="max-w-3xl text-lg leading-8 text-muted">{solution.problemSummary}</p>
              <h3 className="section-label mt-10 border-b border-ink pb-3 text-muted">Ideal for</h3>
              <ul className="grid sm:grid-cols-2">
                {solution.idealFor.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 border-b border-line py-4 text-sm leading-6 text-ink sm:odd:pr-6 sm:even:border-l sm:even:pl-6"
                  >
                    <Check size={16} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="solution-scope-heading"
          className="page-gutter border-y border-ink bg-ink py-16 text-paper sm:py-20 lg:py-24"
        >
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="section-label text-accent-light">Typical deliverables</p>
              <p className="mt-4 text-sm leading-6 text-paper/65">
                Delivered under our{' '}
                <Link
                  href={`/services/${solution.serviceSlug}/`}
                  className="text-paper-light underline underline-offset-4 hover:text-accent-light"
                >
                  {solution.serviceLabel.toLowerCase()}
                </Link>{' '}
                service, with custom-code ownership after final payment.
              </p>
            </div>
            <div className="lg:col-span-8">
              <h2 id="solution-scope-heading" className="max-w-4xl text-4xl font-semibold tracking-[-0.045em] text-paper-light sm:text-5xl">
                What a focused version one includes.
              </h2>
              <ul className="mt-10 border-t border-paper/25">
                {solution.includedFeatures.map((item, index) => (
                  <li
                    key={item}
                    className="grid grid-cols-[2rem_1fr] gap-4 border-b border-paper/20 py-5 text-sm leading-6 text-paper/80"
                  >
                    <span className="font-mono text-xs text-accent-light">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {solution.comparison && (
          <section
            aria-labelledby="solution-comparison-heading"
            className="page-gutter border-b border-line bg-paper py-16 sm:py-20"
          >
            <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <p className="section-label text-accent">{solution.comparison.eyebrow}</p>
                <h2
                  id="solution-comparison-heading"
                  className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl"
                >
                  {solution.comparison.heading}
                </h2>
                <p className="mt-4 max-w-sm text-sm leading-6 text-muted">
                  {solution.comparison.intro}
                </p>
              </div>
              <div className="lg:col-span-8">
                <div className="overflow-x-auto border border-ink bg-paper-light">
                  <table className="w-full border-collapse text-left text-sm">
                    <caption className="sr-only">{solution.comparison.caption}</caption>
                    <thead>
                      <tr className="border-b border-ink bg-paper-deep">
                        {solution.comparison.headers.map((header) => (
                          <th
                            key={header}
                            scope="col"
                            className="px-4 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.12em] text-ink"
                          >
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {solution.comparison.rows.map((row) => (
                        <tr key={row[0]} className="border-b border-line last:border-b-0">
                          {row.map((cell, cellIdx) => (
                            <td
                              key={`${row[0]}-${cellIdx}`}
                              className={`px-4 py-4 align-top leading-6 ${
                                cellIdx === 0 ? 'font-semibold text-ink' : 'text-muted'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </section>
        )}

        <section aria-labelledby="solution-proof-heading" className="page-gutter border-b border-line bg-paper-deep py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="section-label text-accent">Inspectable proof</p>
              <h2 id="solution-proof-heading" className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
                Relevant live work
              </h2>
            </div>
            <div className="lg:col-span-8">
              {proofProjects.map((project) => (
                <article key={project.slug} className="border-t border-ink py-7 first:border-t-0 first:pt-0">
                  <p className="section-label text-muted">{project.contextLabel}</p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">{project.summary}</p>
                  <Link
                    href={`/work/${project.slug}/`}
                    className="mt-5 inline-flex min-h-11 items-center gap-2 border-b border-ink text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    Read case study
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="solution-faq-heading" className="page-gutter bg-paper-light py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="section-label text-accent">Common questions</p>
              <h2 id="solution-faq-heading" className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
                {solution.shortTitle} FAQs
              </h2>
            </div>
            <div className="lg:col-span-8">
              <div className="border-t border-ink">
                {solution.faqs.map((faq) => (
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

        <section aria-labelledby="solution-related-heading" className="page-gutter border-t border-line bg-paper-deep py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="section-label text-accent">Keep exploring</p>
              <h2 id="solution-related-heading" className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-ink">
                Related guides &amp; solutions
              </h2>
            </div>
            <div className="grid gap-10 lg:col-span-8 sm:grid-cols-2">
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
              <div>
                <h3 className="section-label border-b border-ink pb-3 text-muted">Other UK solutions</h3>
                <ul className="mt-4 space-y-4">
                  {otherSolutions.map((other) => (
                    <li key={other.slug} className="border-b border-line pb-4 last:border-b-0">
                      <Link
                        href={`/solutions/${other.slug}/`}
                        className="inline-flex min-h-11 items-center gap-2 text-base font-semibold text-ink transition-colors hover:text-accent"
                      >
                        {other.shortTitle}
                        <ArrowRight size={15} aria-hidden="true" />
                      </Link>
                      <p className="mt-1 text-xs text-muted">{other.investmentLabel}</p>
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
