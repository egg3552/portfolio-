import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import Navigation from '@/components/Navigation';
import { getProject, projects } from '@/data/projects';
import {
  ORGANIZATION_ID,
  PERSON_ID,
  WEBSITE_ID,
  absoluteUrl,
} from '@/lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return {};
  }

  const title = project.seoTitle;
  const pageUrl = `/work/${project.slug}/`;
  const isIosApp = project.serviceSlug === 'ios-app-development';
  const image = {
    url: project.desktopImage,
    width: isIosApp ? 900 : 1425,
    height: isIosApp ? 1200 : 891,
    alt: `${project.title} ${isIosApp ? "iPad" : "desktop"} interface`,
  };

  return {
    title,
    description: project.seoDescription,
    alternates: { canonical: pageUrl },
    openGraph: {
      type: 'website',
      title,
      description: project.seoDescription,
      url: pageUrl,
      siteName: 'M.A. Studio',
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: project.seoDescription,
      images: [image],
    },
  };
}

export default async function ProjectCaseStudy({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const isIosApp = project.serviceSlug === 'ios-app-development';
  const liveLabel = isIosApp ? 'View on the App Store' : 'Visit live product';
  const position = projects.findIndex((item) => item.slug === project.slug) + 1;
  const pageUrl = absoluteUrl(`/work/${project.slug}/`);
  const caseStudyJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CreativeWork',
        '@id': `${pageUrl}#case-study`,
        name: project.title,
        headline: project.seoTitle,
        description: project.seoDescription,
        url: pageUrl,
        inLanguage: 'en-GB',
        genre: 'Case study',
        keywords: project.tags,
        image: {
          '@type': 'ImageObject',
          url: absoluteUrl(project.desktopImage),
          width: isIosApp ? 900 : 1425,
          height: isIosApp ? 1200 : 891,
        },
        author: { '@id': PERSON_ID },
        creator: { '@id': PERSON_ID },
        publisher: { '@id': ORGANIZATION_ID },
        isPartOf: { '@id': WEBSITE_ID },
        mainEntityOfPage: { '@id': `${pageUrl}#webpage` },
        about: {
          '@type': 'Service',
          name: project.serviceLabel,
          url: absoluteUrl(`/services/${project.serviceSlug}/`),
        },
      },
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: project.seoTitle,
        description: project.seoDescription,
        inLanguage: 'en-GB',
        isPartOf: { '@id': WEBSITE_ID },
        primaryImageOfPage: absoluteUrl(project.desktopImage),
        mainEntity: { '@id': `${pageUrl}#case-study` },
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
            name: project.title,
            item: pageUrl,
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-[100dvh] bg-paper text-ink">
      <JsonLd data={caseStudyJsonLd} />
      <Navigation />
      <main id="main" tabIndex={-1} className="outline-none">
        <article>
          <header className="page-gutter border-b border-line pb-16 pt-14 sm:pb-20 sm:pt-20 lg:pb-24 lg:pt-24">
            <div className="mx-auto max-w-7xl">
              <Link
                href="/#projects"
                className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
              >
                <ArrowLeft size={16} aria-hidden="true" />
                Back to projects
              </Link>

              <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-4">
                  <p className="section-label text-accent">Case study {String(position).padStart(2, '0')}</p>
                  <p className="section-label mt-4 text-muted">{project.contextLabel}</p>
                </div>
                <div className="lg:col-span-8">
                  <h1 className="max-w-5xl text-4xl font-semibold leading-[1.06] tracking-[-0.055em] text-ink sm:text-6xl lg:text-7xl xl:text-8xl">
                    {project.title}
                  </h1>
                  <p className="mt-7 max-w-3xl text-lg leading-8 text-muted sm:text-xl">
                    {project.summary}
                  </p>
                  <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-12 items-center gap-2 border border-ink bg-ink px-5 text-sm font-semibold text-paper-light transition-colors hover:border-accent hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
                      aria-label={`${liveLabel} (opens in a new tab): ${project.title}`}
                    >
                      {liveLabel}
                      <ArrowUpRight size={16} aria-hidden="true" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                    <p className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-muted">
                      {project.tags.join(' · ')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </header>

          <section aria-labelledby="project-context" className="page-gutter py-16 sm:py-20 lg:py-24">
            <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <p className="section-label text-accent">The brief</p>
                <h2 id="project-context" className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
                  Context, role and commercial problem
                </h2>
              </div>
              <dl className="grid gap-10 lg:col-span-8 sm:grid-cols-2">
                <div className="border-t border-ink pt-4">
                  <dt className="section-label text-muted">Context</dt>
                  <dd className="mt-4 text-base leading-7 text-ink">{project.context}</dd>
                </div>
                <div className="border-t border-ink pt-4">
                  <dt className="section-label text-muted">My role</dt>
                  <dd className="mt-4 text-base leading-7 text-ink">{project.role}</dd>
                </div>
                <div className="border-t border-line pt-4 sm:col-span-2">
                  <dt className="section-label text-muted">Problem</dt>
                  <dd className="mt-4 max-w-3xl text-xl leading-8 tracking-[-0.015em] text-ink sm:text-2xl">
                    {project.problem}
                  </dd>
                </div>
              </dl>
            </div>
          </section>

          <section aria-labelledby="interface-heading" className="page-gutter border-y border-ink bg-ink py-16 text-paper sm:py-20 lg:py-24">
            <div className="mx-auto max-w-7xl">
              <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-4">
                  <p className="section-label text-accent-light">Live interface</p>
                </div>
                <div className="lg:col-span-8">
                  <h2 id="interface-heading" className="text-4xl font-semibold tracking-[-0.045em] text-paper-light sm:text-5xl">
                    {isIosApp ? 'Built for iPad and iPhone' : 'Built for desktop and mobile'}
                  </h2>
                  <p className="mt-5 max-w-2xl text-base leading-7 text-paper/65">
                    {isIosApp ? 'Screenshots from the published App Store listing.' : 'These screenshots were captured from the live deployed project, not from a design mock-up.'}
                  </p>
                </div>
              </div>

              <div className="mt-12 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(220px,0.28fr)] lg:gap-10">
                <figure className={isIosApp ? 'mx-auto w-full max-w-md' : undefined}>
                  <div className="overflow-hidden border border-paper/25 bg-paper-light p-2 sm:p-3">
                    <Image
                      src={project.desktopImage}
                      alt={`${project.title} ${isIosApp ? 'on iPad' : 'shown at desktop width'}`}
                      width={isIosApp ? 900 : project.slug === 'soundsgood' ? 1440 : 1425}
                      height={isIosApp ? 1200 : project.slug === 'soundsgood' ? 900 : 891}
                      sizes="(min-width: 1024px) 950px, 100vw"
                      className="h-auto w-full"
                    />
                  </div>
                  <figcaption className="section-label mt-3 text-paper/70">{isIosApp ? 'iPad library' : 'Desktop interface'}</figcaption>
                </figure>

                <figure className="mx-auto w-full max-w-[390px] lg:max-w-none">
                  <div className="overflow-hidden border border-paper/25 bg-paper-light p-2">
                    <Image
                      src={project.mobileImage}
                      alt={`${project.title} ${isIosApp ? 'keyboard on iPhone' : 'shown at mobile width'}`}
                      width={isIosApp ? 506 : 390}
                      height={isIosApp ? 1100 : 844}
                      sizes="(min-width: 1024px) 300px, 390px"
                      className="h-auto w-full"
                    />
                  </div>
                  <figcaption className="section-label mt-3 text-paper/70">{isIosApp ? 'iPhone keyboard' : 'Mobile interface'}</figcaption>
                </figure>
              </div>
            </div>
          </section>

          <section aria-labelledby="delivery-heading" className="page-gutter py-16 sm:py-20 lg:py-24">
            <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <p className="section-label text-accent">What was delivered</p>
                <h2 id="delivery-heading" className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
                  Functionality and decisions
                </h2>
              </div>
              <div className="grid gap-12 lg:col-span-8 xl:grid-cols-2">
                <section>
                  <h3 className="section-label border-b border-ink pb-4 text-muted">Important functionality</h3>
                  <ul>
                    {project.functionality.map((item) => (
                      <li key={item} className="flex gap-3 border-b border-line py-4 text-sm leading-6 text-ink">
                        <Check size={17} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
                <section>
                  <h3 className="section-label border-b border-ink pb-4 text-muted">Technical and product decisions</h3>
                  <ol>
                    {project.decisions.map((decision, index) => (
                      <li key={decision} className="grid grid-cols-[2rem_1fr] gap-3 border-b border-line py-4 text-sm leading-6 text-ink">
                        <span className="font-mono text-xs text-accent">{String(index + 1).padStart(2, '0')}</span>
                        <span>{decision}</span>
                      </li>
                    ))}
                  </ol>
                </section>
              </div>
            </div>
          </section>

          <section aria-labelledby="outcome-heading" className="page-gutter border-t border-line bg-paper-deep py-16 sm:py-20 lg:py-24">
            <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <p className="section-label text-accent">Outcome</p>
              </div>
              <div className="lg:col-span-8">
                <h2 id="outcome-heading" className="max-w-4xl text-3xl font-semibold leading-tight tracking-[-0.04em] text-ink sm:text-5xl">
                  {project.outcome}
                </h2>
              </div>
            </div>
          </section>

          <section aria-labelledby="related-service-heading" className="page-gutter border-t border-ink bg-ink py-16 text-paper sm:py-20 lg:py-24">
            <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <p className="section-label text-accent-light">Related service</p>
              </div>
              <div className="lg:col-span-8">
                <h2 id="related-service-heading" className="max-w-4xl text-3xl font-semibold tracking-[-0.04em] text-paper-light sm:text-5xl">
                  {project.serviceLabel}
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-7 text-paper/65">
                  See how M.A. Studio scopes this kind of work, what the service includes, and where its boundaries sit.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    href={`/services/${project.serviceSlug}/`}
                    className="inline-flex min-h-12 items-center gap-2 border border-paper bg-paper px-5 text-sm font-semibold text-ink transition-colors hover:border-accent-light hover:bg-accent-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent-light"
                  >
                    Explore the service
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                  <Link
                    href="/#contact"
                    className="inline-flex min-h-12 items-center border border-paper/40 px-5 text-sm font-semibold text-paper-light transition-colors hover:border-accent-light hover:text-accent-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent-light"
                  >
                    Start a project
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
}
