import type { Metadata } from 'next';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import Navigation from '@/components/Navigation';
import TrackedLink from '@/components/TrackedLink';
import { projects } from '@/data/projects';
import { buildContactHref } from '@/lib/track';
import {
  OG_IMAGE,
  ORGANIZATION_ID,
  PERSON_ID,
  SITE_NAME,
  WEBSITE_ID,
  absoluteUrl,
} from '@/lib/site';

const title = 'Web, iOS & Website Case Studies UK';
const description =
  'Inspect M.A. Studio’s live apps and bespoke website case studies — including Frostoji on the App Store, SoundsGood SaaS, FieldFlow and UK business sites.';
const pageUrl = absoluteUrl('/work/');

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/work/' },
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    title,
    description,
    url: '/work/',
    siteName: SITE_NAME,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'M.A. Studio web, iOS and bespoke website case studies',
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

const workJsonLd = {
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
      mainEntity: { '@id': `${pageUrl}#projects` },
      breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
    },
    {
      '@type': 'ItemList',
      '@id': `${pageUrl}#projects`,
      name: 'M.A. Studio case studies',
      itemListElement: projects.map((project, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'CreativeWork',
          '@id': `${absoluteUrl(`/work/${project.slug}/`)}#case-study`,
          name: project.title,
          description: project.seoDescription,
          url: absoluteUrl(`/work/${project.slug}/`),
          image: absoluteUrl(project.desktopImage),
          creator: { '@id': PERSON_ID },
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
          name: 'Work',
          item: pageUrl,
        },
      ],
    },
  ],
};

function ProjectCard({
  project,
  number,
}: {
  project: (typeof projects)[number];
  number: string;
}) {
  const isIosApp = project.serviceSlug === 'ios-app-development' && !project.isSingleMedia;
  const externalLabel = project.liveLabel ?? (isIosApp ? 'View on the App Store' : 'Visit live project');
  return (
    <article className="group">
      <Link
        href={`/work/${project.slug}/`}
        className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        aria-label={`Project ${number}: Read the ${project.title} case study`}
      >
        <div className="relative aspect-[16/10] overflow-hidden border border-line bg-paper-deep">
          {project.isSingleMedia ? (
            <div className="flex h-full items-center justify-center bg-ink p-2 sm:p-3">
              <Image
                src={project.desktopImage}
                alt={`${project.title} terminal preflight audit report`}
                width={project.desktopWidth}
                height={project.desktopHeight}
                sizes="(min-width: 1440px) 624px, (min-width: 1024px) 45vw, 100vw"
                className="h-full w-full object-contain"
              />
            </div>
          ) : isIosApp ? (
            <div className="flex h-full items-center justify-center gap-3 bg-ink px-4 py-3 sm:gap-5">
              <Image
                src={project.desktopImage}
                alt={`${project.title} on iPad`}
                width={project.desktopWidth}
                height={project.desktopHeight}
                sizes="(min-width: 1024px) 360px, 60vw"
                className="h-full w-auto max-w-[62%] object-contain"
              />
              <Image
                src={project.mobileImage}
                alt={`${project.title} on iPhone`}
                width={project.mobileWidth}
                height={project.mobileHeight}
                sizes="(min-width: 1024px) 190px, 32vw"
                className="h-full w-auto max-w-[32%] object-contain"
              />
            </div>
          ) : (
            <Image
              src={project.desktopImage}
              alt={`${project.title} desktop interface`}
              fill
              sizes="(min-width: 1440px) 624px, (min-width: 1024px) 45vw, 100vw"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.015]"
            />
          )}
          <div className="absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-ink/70 to-transparent p-5 text-white sm:p-6">
            <span className="section-label text-white">Case study {number}</span>
            <span className="flex h-10 w-10 items-center justify-center border border-white/70 bg-ink/30 backdrop-blur-sm transition-colors group-hover:border-accent group-hover:bg-accent">
              <ArrowRight size={18} aria-hidden="true" />
            </span>
          </div>
        </div>
      </Link>

      <div className="mt-5 border-t border-line pt-5">
        <p className="section-label text-accent">{project.contextLabel}</p>
        <h3 className="mt-3 text-3xl font-semibold leading-tight tracking-[-0.04em] text-ink sm:text-4xl">
          {project.title}
        </h3>
        <p className="mt-4 max-w-xl text-sm leading-6 text-muted">{project.summary}</p>
        <p className="mt-5 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-muted">
          {project.tags.join(' · ')}
        </p>

        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
          <Link
            href={`/work/${project.slug}/`}
            className="inline-flex min-h-11 items-center gap-2 border-b border-ink text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
          >
            Read case study
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 border-b border-line text-sm font-semibold text-muted transition-colors hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
            aria-label={`${externalLabel} (opens in a new tab): ${project.title}`}
          >
            {externalLabel}
            <ArrowUpRight size={15} aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>
    </article>
  );
}

export default function WorkPage() {
  const appProjects = projects.filter((p) => p.category === 'app');
  const websiteProjects = projects.filter((p) => p.category === 'website');

  return (
    <div className="min-h-[100dvh] bg-paper text-ink">
      <JsonLd data={workJsonLd} />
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
                <li aria-current="page">Work</li>
              </ol>
            </nav>
            <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <p className="section-label text-accent">Portfolio &amp; case studies</p>
              </div>
              <div className="lg:col-span-8">
                <h1 className="max-w-5xl text-4xl font-semibold leading-[1.06] tracking-[-0.055em] text-ink sm:text-6xl lg:text-7xl xl:text-8xl">
                  Apps, web products and bespoke websites.
                </h1>
                <p className="mt-7 max-w-3xl text-lg leading-8 text-muted sm:text-xl">
                  Every project here is live and inspectable — clearly labelled as a published App Store product, live SaaS product, independent guide or fictional business concept.
                </p>
              </div>
            </div>
          </div>
        </header>

        <section aria-labelledby="apps-work-heading" className="page-gutter py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-8 border-b border-line pb-10 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <p className="section-label text-accent">Web &amp; iOS applications</p>
              </div>
              <div className="lg:col-span-8">
                <h2 id="apps-work-heading" className="text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-5xl">
                  Full-stack products &amp; mobile apps
                </h2>
              </div>
            </div>

            <div className="grid gap-x-8 gap-y-14 pt-10 sm:gap-y-16 sm:pt-14 lg:grid-cols-2 lg:gap-y-20">
              {appProjects.map((project, index) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  number={String(index + 1).padStart(2, '0')}
                />
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="websites-work-heading"
          className="page-gutter border-y border-line bg-paper-light py-16 sm:py-20 lg:py-24"
        >
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-8 border-b border-line pb-10 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <p className="section-label text-accent">Bespoke websites &amp; concepts</p>
              </div>
              <div className="lg:col-span-8">
                <h2 id="websites-work-heading" className="text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-5xl">
                  Fast, accessible public websites
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
                  Static, dependency-light business websites built around clear positioning, accessibility and technical SEO foundations. Looking for a business site? See the{' '}
                  <Link
                    href="/services/bespoke-websites/"
                    className="font-semibold text-ink underline underline-offset-4 hover:text-accent"
                  >
                    £500 bespoke website service
                  </Link>
                  .
                </p>
              </div>
            </div>

            <div className="grid gap-x-8 gap-y-14 pt-10 sm:gap-y-16 sm:pt-14 lg:grid-cols-2 lg:gap-y-20">
              {websiteProjects.map((project, index) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  number={String(appProjects.length + index + 1).padStart(2, '0')}
                />
              ))}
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
                Planning a web app, mobile app or bespoke website?
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-7 text-muted">
                Compare services and starting prices, or send a short brief with what your users need to do.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <TrackedLink
                  href={buildContactHref({ intent: 'mockup' })}
                  eventProps={{ location: 'work_bottom_cta', intent: 'mockup' }}
                  className="inline-flex min-h-12 items-center gap-2 bg-ink px-6 text-sm font-semibold text-paper-light transition-colors hover:bg-accent"
                >
                  Request a free mockup
                  <ArrowRight size={16} aria-hidden="true" />
                </TrackedLink>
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
