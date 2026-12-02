import { ArrowRight, PanelsTopLeft, Smartphone, TabletSmartphone } from 'lucide-react';
import Link from 'next/link';

const services = [
  {
    icon: <PanelsTopLeft size={20} aria-hidden="true" />,
    number: '01',
    title: 'Web apps',
    description:
      'Give customers a place to book, or your team a dashboard to manage jobs, payments and records from a browser.',
    detail: 'Portals, dashboards and SaaS products',
    href: '/services/web-app-development/',
  },
  {
    icon: <Smartphone size={20} aria-hidden="true" />,
    number: '02',
    title: 'iOS apps',
    description:
      'Put your service on iPhone, from the first sign-in to the tasks customers come back for. Try a working build with your testers before launch.',
    detail: 'iPhone design and TestFlight builds',
    href: '/services/ios-app-development/',
  },
  {
    icon: <TabletSmartphone size={20} aria-hidden="true" />,
    number: '03',
    title: 'Android apps',
    description:
      'Help customers or field teams get work done on Android. Plan for the screens they carry, the permissions they need and the connections they use.',
    detail: 'Device testing and Google Play release',
    href: '/services/android-app-development/',
  },
];

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="page-gutter border-y border-line bg-paper-light py-20 sm:py-24 lg:py-32"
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
              Where will people use your app?
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
              Start with the job your users need to do. We can build for one platform first or connect web and mobile through a shared backend.
            </p>
          </div>
        </header>

        <div className="mt-14 grid border-t border-ink/30 sm:mt-20 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="flex flex-col border-b border-ink/20 py-8 lg:min-h-[24rem] lg:border-b-0 lg:border-r lg:px-8 lg:py-9 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0"
            >
              <div className="flex items-center justify-between text-accent">
                {service.icon}
                <span className="font-mono text-xs text-muted">{service.number}</span>
              </div>
              <h3 className="mt-8 text-3xl font-semibold tracking-[-0.035em] text-ink lg:mt-12">
                {service.title}
              </h3>
              <p className="mt-5 text-base leading-7 text-muted">{service.description}</p>
              <p className="section-label mt-10 border-t border-line pt-5 text-ink lg:mt-auto">
                {service.detail}
              </p>
              <Link
                href={service.href}
                className="mt-5 inline-flex min-h-11 w-fit items-center gap-2 border-b border-ink text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
              >
                Explore {service.title.toLowerCase()}
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-line pt-8 sm:flex-row sm:items-center">
          <p className="text-sm leading-6 text-muted">
            Also available:{' '}
            <Link
              href="/services/bespoke-websites/"
              className="font-semibold text-ink underline underline-offset-4 hover:text-accent"
            >
              £500 bespoke business websites
            </Link>{' '}
            and{' '}
            <Link
              href="/services/tailored-seo/"
              className="font-semibold text-ink underline underline-offset-4 hover:text-accent"
            >
              tailored technical SEO
            </Link>{' '}
            for UK businesses.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link
              href="/solutions/"
              className="inline-flex min-h-11 w-fit shrink-0 items-center gap-2 border-b border-line text-sm font-semibold text-muted transition-colors hover:border-accent hover:text-accent"
            >
              Browse by UK sector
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
