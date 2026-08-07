import { ArrowRight, LayoutTemplate, PanelsTopLeft, Search } from 'lucide-react';
import Link from 'next/link';

const services = [
  {
    icon: <LayoutTemplate size={20} aria-hidden="true" />,
    number: '01',
    title: 'Brochure websites',
    description:
      'Completely bespoke, responsive sites that explain your offer clearly, build trust, and turn attention into enquiries.',
    detail: 'Focused scopes available with 48-hour delivery',
    href: '/services/bespoke-websites/',
  },
  {
    icon: <PanelsTopLeft size={20} aria-hidden="true" />,
    number: '02',
    title: 'Full web apps',
    description:
      'Purpose-built digital products with polished interfaces, secure backend logic, databases, accounts, and integrations.',
    detail: 'Full-stack product design and development',
    href: '/services/web-app-development/',
  },
  {
    icon: <Search size={20} aria-hidden="true" />,
    number: '03',
    title: 'Tailored SEO',
    description:
      'A product-specific SEO approach shaped around your audience, market, search intent, content, and technical foundations.',
    detail: 'Tailored to each product — never one-size-fits-all',
    href: '/services/tailored-seo/',
  },
];

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="page-gutter scroll-mt-24 border-y border-line bg-paper-light py-20 sm:py-24 lg:py-32"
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
              Digital work shaped around your product.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
              From focused company sites to complete applications, every build combines bespoke development with SEO tailored to what you sell and who needs it.
            </p>
          </div>
        </header>

        <div className="mt-14 grid border-t border-ink/30 sm:mt-20 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="flex flex-col border-b border-ink/20 py-8 lg:min-h-[24rem] lg:border-b-0 lg:border-r lg:px-8 lg:py-9 lg:last:border-r-0 lg:first:pl-0 lg:last:pr-0"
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
                Explore the service
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
