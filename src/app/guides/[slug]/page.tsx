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
  PERSON_ID,
  SITE_NAME,
  WEBSITE_ID,
  absoluteUrl,
} from '@/lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);

  if (!guide) {
    return {};
  }

  const pagePath = `/guides/${guide.slug}/`;
  const image = {
    url: OG_IMAGE,
    width: 1200,
    height: 630,
    alt: `${guide.title} — ${SITE_NAME}`,
  };

  return {
    title: guide.metaTitle,
    description: guide.metaDescription,
    alternates: { canonical: pagePath },
    openGraph: {
      type: 'article',
      locale: 'en_GB',
      title: guide.metaTitle,
      description: guide.metaDescription,
      url: pagePath,
      siteName: SITE_NAME,
      publishedTime: guide.publishedAt,
      modifiedTime: guide.updatedAt,
      authors: ['Matthew Alden'],
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: guide.metaTitle,
      description: guide.metaDescription,
      images: [image],
    },
  };
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuide(slug);

  if (!guide) {
    notFound();
  }

  const pageUrl = absoluteUrl(`/guides/${guide.slug}/`);
  const relatedServices = guide.relatedServiceSlugs
    .map((s) => getService(s))
    .filter((item): item is (typeof services)[number] => Boolean(item));
  const relatedProjects = guide.relatedProjectSlugs
    .map((p) => getProject(p))
    .filter((item): item is (typeof projects)[number] => Boolean(item));
  const otherGuides = guides.filter((g) => g.slug !== guide.slug).slice(0, 2);

  const guideJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${pageUrl}#article`,
        headline: guide.title,
        name: guide.metaTitle,
        description: guide.metaDescription,
        url: pageUrl,
        inLanguage: 'en-GB',
        datePublished: guide.publishedAt,
        dateModified: guide.updatedAt,
        image: {
          '@type': 'ImageObject',
          url: absoluteUrl(OG_IMAGE),
          width: 1200,
          height: 630,
        },
        author: { '@id': PERSON_ID },
        publisher: { '@id': ORGANIZATION_ID },
        mainEntityOfPage: { '@id': `${pageUrl}#webpage` },
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['h1', '#direct-answer'],
        },
      },
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: guide.metaTitle,
        description: guide.metaDescription,
        inLanguage: 'en-GB',
        isPartOf: { '@id': WEBSITE_ID },
        mainEntity: { '@id': `${pageUrl}#article` },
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
            name: 'Guides',
            item: absoluteUrl('/guides/'),
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: guide.title,
            item: pageUrl,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: guide.faqs.map((faq) => ({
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
      <JsonLd data={guideJsonLd} />
      <Navigation />
      <main id="main" tabIndex={-1} className="outline-none">
        <article>
          <header className="page-gutter border-b border-ink pb-14 pt-14 sm:pb-20 sm:pt-20 lg:pb-24 lg:pt-24">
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
                    <Link className="border-b border-line hover:border-accent hover:text-accent" href="/guides/">
                      Guides
                    </Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page" className="text-ink">
                    {guide.eyebrow}
                  </li>
                </ol>
              </nav>

              <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-4">
                  <p className="section-label text-accent">{guide.eyebrow}</p>
                  <p className="mt-4 font-mono text-xs text-muted">
                    By Matthew Alden · {guide.readingTime}
                  </p>
                  <p className="mt-2 font-mono text-xs text-muted">
                    Updated <time dateTime={guide.updatedAt}>{guide.updatedAt}</time>
                  </p>
                </div>
                <div className="lg:col-span-8">
                  <h1 className="max-w-5xl text-4xl font-semibold leading-[1.06] tracking-[-0.05em] text-ink sm:text-6xl lg:text-7xl">
                    {guide.title}
                  </h1>
                  <p className="mt-7 max-w-3xl text-lg leading-8 text-muted sm:text-xl">
                    {guide.summary}
                  </p>
                  <div className="mt-8 flex flex-wrap gap-4">
                    <Link
                      href="/#contact"
                      className="inline-flex min-h-12 items-center gap-2 bg-ink px-6 text-sm font-semibold text-paper-light transition-colors hover:bg-accent"
                    >
                      Discuss your project
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                    <Link
                      href="/guides/"
                      className="inline-flex min-h-12 items-center gap-2 border border-ink px-5 text-sm font-semibold text-ink transition-colors hover:bg-paper-light"
                    >
                      <ArrowLeft size={16} aria-hidden="true" />
                      All guides
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </header>

          <div className="page-gutter py-16 sm:py-20 lg:py-24">
            <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 lg:gap-10">
              <aside aria-label="Guide contents" className="lg:col-span-4">
                <div className="lg:sticky lg:top-28">
                  <p className="section-label text-accent">In this guide</p>
                  <ol className="mt-5 border-t border-ink">
                    {guide.sections.map((section, index) => (
                      <li key={section.id} className="border-b border-line">
                        <a
                          href={`#${section.id}`}
                          className="flex min-h-11 items-center gap-3 py-2.5 text-sm leading-6 text-muted transition-colors hover:text-accent"
                        >
                          <span className="font-mono text-xs text-accent">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span>{section.heading}</span>
                        </a>
                      </li>
                    ))}
                    <li className="border-b border-line">
                      <a
                        href="#guide-faq"
                        className="flex min-h-11 items-center gap-3 py-2.5 text-sm leading-6 text-muted transition-colors hover:text-accent"
                      >
                        <span className="font-mono text-xs text-accent">
                          {String(guide.sections.length + 1).padStart(2, '0')}
                        </span>
                        <span>Common questions</span>
                      </a>
                    </li>
                  </ol>
                </div>
              </aside>

              <div className="space-y-14 lg:col-span-8">
                <section
                  id="direct-answer"
                  aria-label="Direct answer and key takeaway"
                  className="border-l-2 border-accent bg-paper-light p-6 sm:p-7"
                >
                  <p className="section-label text-accent">Key takeaway</p>
                  <p className="mt-3 text-base font-medium leading-7 text-ink sm:text-lg sm:leading-8">
                    {guide.directAnswer}
                  </p>
                </section>

                {guide.sections.map((section) => (
                  <section key={section.id} id={section.id} aria-labelledby={`${section.id}-heading`}>
                    <h2
                      id={`${section.id}-heading`}
                      className="text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl"
                    >
                      {section.heading}
                    </h2>
                    <div className="mt-5 space-y-5">
                      {section.paragraphs.map((paragraph) => (
                        <p key={paragraph} className="max-w-3xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
                          {paragraph}
                        </p>
                      ))}
                    </div>

                    {section.bullets && (
                      <ul className="mt-6 border-t border-ink">
                        {section.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex gap-3 border-b border-line py-4 text-sm leading-6 text-ink sm:text-base sm:leading-7"
                          >
                            <Check size={17} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {section.table && (
                      <div className="mt-7 overflow-x-auto border border-ink bg-paper-light">
                        <table className="w-full border-collapse text-left text-sm">
                          <caption className="sr-only">{section.table.caption}</caption>
                          <thead>
                            <tr className="border-b border-ink bg-paper-deep">
                              {section.table.headers.map((header) => (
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
                            {section.table.rows.map((row) => (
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
                    )}
                  </section>
                ))}

                <section id="guide-faq" aria-labelledby="guide-faq-heading" className="border-t border-ink pt-12">
                  <p className="section-label text-accent">Frequently asked questions</p>
                  <h2
                    id="guide-faq-heading"
                    className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl"
                  >
                    Common questions
                  </h2>
                  <div className="mt-6 border-t border-ink">
                    {guide.faqs.map((faq) => (
                      <details key={faq.question} className="group border-b border-line">
                        <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-base font-semibold text-ink marker:content-none [&::-webkit-details-marker]:hidden">
                          <span>{faq.question}</span>
                          <ChevronDown
                            size={18}
                            className="shrink-0 transition-transform group-open:rotate-180"
                            aria-hidden="true"
                          />
                        </summary>
                        <p className="pb-5 pr-8 text-sm leading-7 text-muted sm:text-base">
                          {faq.answer}
                        </p>
                      </details>
                    ))}
                  </div>
                </section>
              </div>
            </div>
          </div>

          <section
            aria-labelledby="guide-related-heading"
            className="page-gutter border-y border-ink bg-ink py-16 text-paper sm:py-20 lg:py-24"
          >
            <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <p className="section-label text-accent-light">Related services &amp; proof</p>
                <h2
                  id="guide-related-heading"
                  className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-paper-light sm:text-4xl"
                >
                  See how M.A. Studio scopes and builds this work.
                </h2>
                <p className="mt-4 text-sm leading-6 text-paper/70">
                  Planning internal software or a custom mobile app? Request a free concept mockup and fixed-price written scope.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <TrackedLink
                    href={buildContactHref({ intent: 'mockup' })}
                    eventProps={{ location: 'guide_bottom_cta', guide: guide.slug, intent: 'mockup' }}
                    className="inline-flex min-h-12 items-center gap-2 bg-paper px-5 text-sm font-semibold text-ink transition-colors hover:bg-accent-light"
                  >
                    Request a free mockup
                    <ArrowRight size={16} aria-hidden="true" />
                  </TrackedLink>
                </div>
              </div>
              <div className="grid gap-10 lg:col-span-8 sm:grid-cols-2">
                <div>
                  <h3 className="section-label border-b border-paper/25 pb-3 text-paper/70">
                    Relevant services
                  </h3>
                  <ul className="mt-4 space-y-5">
                    {relatedServices.map((service) => (
                      <li key={service.slug} className="border-b border-paper/20 pb-5 last:border-b-0">
                        <Link
                          href={`/services/${service.slug}/`}
                          className="inline-flex items-center gap-2 text-lg font-semibold text-paper-light transition-colors hover:text-accent-light"
                        >
                          {service.shortTitle}
                          <ArrowRight size={16} aria-hidden="true" />
                        </Link>
                        <p className="mt-2 text-sm leading-6 text-paper/65">
                          {service.investmentLabel}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="section-label border-b border-paper/25 pb-3 text-paper/70">
                    Inspectable case studies
                  </h3>
                  <ul className="mt-4 space-y-5">
                    {relatedProjects.map((project) => (
                      <li key={project.slug} className="border-b border-paper/20 pb-5 last:border-b-0">
                        <Link
                          href={`/work/${project.slug}/`}
                          className="inline-flex items-center gap-2 text-lg font-semibold text-paper-light transition-colors hover:text-accent-light"
                        >
                          {project.title}
                          <ArrowRight size={16} aria-hidden="true" />
                        </Link>
                        <p className="mt-2 text-sm leading-6 text-paper/65">
                          {project.contextLabel}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section aria-labelledby="more-guides-heading" className="page-gutter bg-paper-deep py-16 sm:py-20">
            <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <p className="section-label text-accent">Keep reading</p>
                <h2 id="more-guides-heading" className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-ink">
                  More UK guides
                </h2>
              </div>
              <div className="grid gap-8 lg:col-span-8 sm:grid-cols-2">
                {otherGuides.map((item) => (
                  <article key={item.slug} className="border-t border-ink pt-5">
                    <p className="section-label text-muted">{item.eyebrow}</p>
                    <h3 className="mt-3 text-xl font-semibold tracking-[-0.025em] text-ink">
                      <Link
                        href={`/guides/${item.slug}/`}
                        className="transition-colors hover:text-accent"
                      >
                        {item.title}
                      </Link>
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-muted">{item.summary}</p>
                    <Link
                      href={`/guides/${item.slug}/`}
                      className="mt-4 inline-flex min-h-11 items-center gap-2 border-b border-ink text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                    >
                      Read guide
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
}
