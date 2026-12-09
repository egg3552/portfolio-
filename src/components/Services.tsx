import { ArrowRight, PanelsTopLeft, Smartphone, TabletSmartphone } from 'lucide-react';
import Link from 'next/link';
import { buildContactHref } from '@/lib/track';
import TrackedLink from './TrackedLink';

const services = [
  {
    icon: <PanelsTopLeft size={20} aria-hidden="true" />,
    number: '01',
    title: 'Internal web apps & portals',
    description:
      'Replace scattered spreadsheets, email chains and manual admin with a secure browser-based operations dashboard, client portal or booking system.',
    detail: 'Custom web software from £2,500',
    cta: 'Explore web app development',
    href: '/services/web-app-development/',
    pkg: 'Internal web portal / operations tool',
  },
  {
    icon: <Smartphone size={20} aria-hidden="true" />,
    number: '02',
    title: 'iOS apps (iPhone & iPad)',
    description:
      'Put your customer service or field workflow directly on iPhone and iPad — engineered around real tasks, tested on TestFlight and prepared for Apple App Review.',
    detail: 'iPhone & iPad · TestFlight · App Store',
    cta: 'Explore iOS app development',
    href: '/services/ios-app-development/',
    pkg: 'Custom iOS or Android mobile app',
  },
  {
    icon: <TabletSmartphone size={20} aria-hidden="true" />,
    number: '03',
    title: 'Android & cross-platform apps',
    description:
      'Equip field staff and customers on Android with dependable workflows, backend sync, device testing and smooth Google Play Console release.',
    detail: 'Device testing & Google Play launch',
    cta: 'Explore Android app development',
    href: '/services/android-app-development/',
    pkg: 'Custom iOS or Android mobile app',
  },
];

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="page-gutter border-b border-line bg-paper-light py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <header className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="section-label text-accent">What M.A. Studio builds</p>
          </div>
          <div className="lg:col-span-8">
            <h2
              id="services-heading"
              className="max-w-4xl text-4xl font-semibold leading-[1.04] tracking-[-0.045em] text-ink sm:text-5xl lg:text-6xl"
            >
              Internal software and mobile apps built around how your business runs.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
              No basic brochure sites or bloated agency layers. Start with the workflow slowing your team down — we ship a focused web portal, native mobile app, or connected suite with a shared database.
            </p>
          </div>
        </header>

        <div className="mt-14 grid border-t border-ink/30 sm:mt-16 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="flex flex-col border-b border-ink/20 py-8 lg:min-h-[24rem] lg:border-b-0 lg:border-r lg:px-7 lg:py-9 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0"
            >
              <div className="flex items-center justify-between text-accent">
                {service.icon}
                <span className="font-mono text-xs text-muted">{service.number}</span>
              </div>
              <h3 className="mt-7 text-2xl font-semibold tracking-[-0.035em] text-ink lg:mt-9 xl:text-3xl">
                {service.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-muted sm:text-base">{service.description}</p>
              <p className="section-label mt-8 border-t border-line pt-5 text-ink lg:mt-auto">
                {service.detail}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                <TrackedLink
                  href={buildContactHref({ intent: 'mockup', pkg: service.pkg })}
                  eventProps={{ location: 'services_card', label: 'Request mockup', service: service.title, intent: 'mockup' }}
                  className="inline-flex min-h-11 w-fit items-center gap-2 border-b border-ink text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
                >
                  Request free mockup
                  <ArrowRight size={15} aria-hidden="true" />
                </TrackedLink>
                <Link
                  href={service.href}
                  className="inline-flex min-h-11 w-fit items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
                >
                  Details
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-line pt-8 sm:flex-row sm:items-center">
          <p className="text-sm leading-6 text-muted">
            Public-facing portals and landing pages include{' '}
            <Link
              href="/services/tailored-seo/"
              className="font-semibold text-ink underline underline-offset-4 hover:text-accent"
            >
              tailored technical SEO
            </Link>{' '}
            with private dashboards blocked from search indexing.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link
              href="/solutions/"
              className="inline-flex min-h-11 w-fit shrink-0 items-center gap-2 border-b border-line text-sm font-semibold text-muted transition-colors hover:border-accent hover:text-accent"
            >
              Browse SMB solutions
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link
              href="/services/"
              className="inline-flex min-h-11 w-fit shrink-0 items-center gap-2 border-b border-ink text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
            >
              View all services
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
