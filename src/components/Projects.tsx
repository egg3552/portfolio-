import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { projects } from '@/data/projects';
import { buildContactHref } from '@/lib/track';
import TrackedLink from './TrackedLink';

const flagshipSlugs = [
  'meridian-fieldops',
  'soundsgood-travel',
  'frostoji',
  'soundsgood',
  'storevet',
  'fieldflow-property-care',
];

export default function Projects() {
  const featuredProjects = flagshipSlugs
    .map((slug) => projects.find((project) => project.slug === slug))
    .filter((project): project is (typeof projects)[number] => Boolean(project));

  return (
    <section id="projects" className="page-gutter bg-paper py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <header className="grid gap-6 border-b border-line pb-8 sm:pb-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="section-label text-accent">Shipped products &amp; demos</p>
          </div>
          <div className="lg:col-span-8">
            <h2 className="text-4xl font-semibold tracking-[-0.045em] text-ink sm:text-5xl">
              Live software and mobile apps you can test today
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              Commercial dispatch, two App Store apps, a live SaaS product, an open-source StoreVet CLI and a full-stack booking portal.
            </p>
          </div>
        </header>

        <div className="grid gap-x-8 gap-y-12 pt-10 lg:grid-cols-2 lg:gap-y-14">
          {featuredProjects.map((project, index) => (
            <article key={project.slug} className="group">
              <Link
                href={`/work/${project.slug}/`}
                className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                aria-label={`Project ${String(index + 1).padStart(2, '0')}: Read the ${project.title} case study`}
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
                  ) : project.serviceSlug === 'ios-app-development' ? (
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
                  <div className="absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-ink/70 to-transparent p-4 text-white sm:p-5">
                    <span className="section-label text-white">Live 0{index + 1}</span>
                    <span className="flex h-9 w-9 items-center justify-center border border-white/70 bg-ink/30 backdrop-blur-sm transition-colors group-hover:border-accent group-hover:bg-accent">
                      <ArrowRight size={16} aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>

              <div className="mt-4 border-t border-line pt-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="section-label text-accent">{project.contextLabel}</p>
                  <p className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-muted">
                    {project.tags.join(' · ')}
                  </p>
                </div>
                <h3 className="mt-2 text-2xl font-semibold leading-tight tracking-[-0.035em] text-ink sm:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-2.5 line-clamp-2 max-w-xl text-sm leading-6 text-muted">{project.summary}</p>

                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                  <Link
                    href={`/work/${project.slug}/`}
                    className="inline-flex min-h-11 items-center gap-2 border-b border-ink text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
                  >
                    Case study
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 border-b border-line text-sm font-semibold text-muted transition-colors hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
                    aria-label={`${project.liveLabel ?? (project.serviceSlug === 'ios-app-development' ? 'View on the App Store' : 'Visit live project')} (opens in a new tab): ${project.title}`}
                  >
                    {project.liveLabel ?? (project.serviceSlug === 'ios-app-development' ? 'View on the App Store' : 'Visit live project')}
                    <ArrowUpRight size={15} aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-line pt-7 sm:flex-row sm:items-center">
          <Link
            href="/work/"
            className="inline-flex min-h-11 w-fit shrink-0 items-center gap-2 border-b border-line text-sm font-semibold text-muted transition-colors hover:border-accent hover:text-accent"
          >
            View all {projects.length} case studies
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <TrackedLink
            href={buildContactHref({ intent: 'mockup' })}
            eventProps={{ location: 'projects_footer', label: 'Request a free mockup', intent: 'mockup' }}
            className="inline-flex min-h-11 w-fit shrink-0 items-center gap-2 bg-ink px-5 text-sm font-semibold text-paper-light transition-colors hover:bg-accent"
          >
            Request a free mockup
            <ArrowRight size={15} aria-hidden="true" />
          </TrackedLink>
        </div>
      </div>
    </section>
  );
}
