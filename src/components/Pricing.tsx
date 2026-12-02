import { ArrowRight, Check, ChevronDown, CreditCard, Server, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';

interface Product {
  number: string;
  name: string;
  price: string;
  from?: boolean;
  priceNote: string;
  suitableFor?: string;
  headlineItems: string[];
  detailItems: string[];
  includedNote?: string;
}

interface OptionalService {
  icon: ReactNode;
  name: string;
  price: string;
  prefix?: string;
  suffix: string;
  details: string;
}

const products: Product[] = [
  {
    number: '01',
    name: 'Starter business web app',
    price: '£2,500',
    from: true,
    priceNote: 'Starting price · written scope required',
    suitableFor:
      'For a secure customer portal, staff system, booking tracker, document portal or internal management dashboard.',
    headlineItems: [
      'Secure login and password recovery',
      'Up to two user roles',
      'One bespoke dashboard',
      'One principal business workflow',
      'Database and administration controls',
    ],
    detailItems: [
      'Responsive mobile and desktop design',
      'A public marketing page',
      'Tailored SEO for all public-facing pages',
      'Secure search-engine blocking for private areas',
      'Deployment and launch',
      '30 days of post-launch bug-fix support',
      'Complete ownership of the custom application code after final payment',
    ],
  },
  {
    number: '02',
    name: 'iOS and Android apps',
    price: 'By quote',
    priceNote: 'One platform or both',
    suitableFor: 'For a customer app, a mobile companion to an existing service or a tool your team uses in the field.',
    headlineItems: [
      'A first release built around your users’ main tasks',
      'Mobile screen design and backend integration',
      'Test builds for the agreed platforms',
      'App Store or Google Play submission support',
    ],
    detailItems: [
      'We agree supported devices, integrations and testing milestones before quoting.',
      'Your written scope sets out the release plan, handover and ongoing support.',
    ],
  },
  {
    number: '03',
    name: 'Expanded bespoke web app',
    price: '£5,000',
    from: true,
    priceNote: 'Starting price · written scope required',
    suitableFor:
      'For products requiring broader functionality, deeper automation or more involved business processes.',
    headlineItems: [
      'Multiple dashboards or user roles',
      'Payments or subscriptions',
      'Automated emails and notifications',
      'External software or API integrations',
      'Advanced reporting and workflows',
    ],
    detailItems: [
      'Document and file management',
      'Customer and staff management systems',
      'Responsive bespoke product design',
      'Tailored SEO for public-facing pages',
      'Deployment and launch',
      'Complete ownership of the custom application code after final payment',
    ],
  },
  {
    number: '04',
    name: 'Complex business platform',
    price: '£10,000',
    from: true,
    priceNote: 'Individually quoted · written scope required',
    suitableFor:
      'For substantial automation, many user types, complex integrations, high user volumes, sensitive information or extensive custom functionality.',
    headlineItems: [
      'Bespoke product architecture and design',
      'Advanced roles, workflows and integrations',
      'Responsive mobile and desktop delivery',
      'Tailored SEO for public-facing pages',
      'Deployment and launch',
    ],
    detailItems: [
      'Secure search-engine blocking for private areas',
      'Infrastructure planned around the agreed usage and data requirements',
      'Complete ownership of the custom platform code after final payment',
    ],
    includedNote:
      'Final scope, milestones, support and infrastructure are confirmed in writing before work begins.',
  },
];

const optionalServices: OptionalService[] = [
  {
    icon: <Server size={19} aria-hidden="true" />,
    name: 'Managed website hosting',
    price: '£19',
    suffix: 'per month',
    details: 'SSL certificate, routine backups, uptime monitoring and basic platform maintenance.',
  },
  {
    icon: <ShieldCheck size={19} aria-hidden="true" />,
    name: 'Web application hosting',
    price: '£39',
    prefix: 'From',
    suffix: 'per month',
    details: 'Final price depends on usage, storage, database requirements and infrastructure.',
  },
  {
    icon: <CreditCard size={19} aria-hidden="true" />,
    name: 'Domain registration and management',
    price: '£25',
    suffix: 'per year for standard domains',
    details:
      'Premium domains and unusual extensions are charged at registrar price plus a £10 annual management fee. Domains are registered in the client’s name and remain transferable.',
  },
];

function Inclusion({ children }: { children: string }) {
  return (
    <li className="flex gap-3 border-b border-line py-3 text-sm leading-6 text-ink">
      <Check size={16} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
      <span>{children}</span>
    </li>
  );
}

export default function Pricing() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="page-gutter border-y border-line bg-paper py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <header className="grid gap-8 border-b border-ink pb-10 sm:pb-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="section-label text-accent">M.A. Studio pricing</p>
          </div>
          <div className="lg:col-span-8">
            <h2
              id="pricing-heading"
              className="max-w-4xl text-4xl font-semibold leading-[1.04] tracking-[-0.045em] text-ink sm:text-5xl lg:text-6xl"
            >
              What will your app cost?
            </h2>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted">
              Web apps start at £2,500. For iOS and Android, we quote around the devices, features and backend your first release needs. Want an interactive ballpark?{' '}
              <Link
                href="/tools/app-cost-calculator/"
                className="font-semibold text-ink underline underline-offset-4 transition-colors hover:text-accent"
              >
                Try the UK App Cost Calculator
              </Link>
              .
            </p>
          </div>
        </header>

        <div className="grid border-b border-ink lg:grid-cols-2">
          {products.map((product, index) => (
            <article
              key={product.number}
              className={`border-b border-line py-10 lg:px-10 lg:py-12 ${
                index % 2 === 0 ? 'lg:border-r lg:pl-0' : 'lg:pr-0'
              } ${index > 1 ? 'lg:border-b-0' : ''}`}
            >
              <p className="section-label text-accent">Product {product.number}</p>
              <h3 className="mt-4 max-w-xl text-3xl font-semibold leading-tight tracking-[-0.035em] text-ink sm:text-4xl">
                {product.name}
              </h3>
              <div className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                {product.from && <span className="text-sm font-semibold text-muted">From</span>}
                <span className="text-[clamp(2rem,10vw,3rem)] font-semibold tracking-[-0.055em] text-ink">{product.price}</span>
              </div>
              <p className="section-label mt-3 text-muted">{product.priceNote}</p>

              {product.suitableFor && (
                <p className="mt-6 max-w-xl text-sm leading-6 text-muted">{product.suitableFor}</p>
              )}

              <h4 className="section-label mt-7 border-b border-ink pb-3 text-muted">Headline scope</h4>
              <ul>
                {product.headlineItems.map((item) => (
                  <Inclusion key={item}>{item}</Inclusion>
                ))}
              </ul>

              <details className="group border-b border-ink">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3 text-sm font-semibold text-ink marker:content-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
                  Full scope and boundaries
                  <span className="sr-only"> for {product.name}</span>
                  <ChevronDown size={17} className="shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <ul className="pb-3">
                  {product.detailItems.map((item) => (
                    <Inclusion key={item}>{item}</Inclusion>
                  ))}
                </ul>
                {product.includedNote && (
                  <p className="mb-5 border-l-2 border-accent pl-4 text-sm leading-6 text-muted">{product.includedNote}</p>
                )}
              </details>
              <Link
                href="/#contact"
                aria-label={`Discuss this package: ${product.name}`}
                className="mt-6 inline-flex min-h-12 items-center justify-center gap-3 bg-ink px-5 py-3 text-sm font-semibold text-paper-light transition-colors hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                Discuss this package
                <ArrowRight size={16} className="shrink-0" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>

        <section aria-labelledby="optional-services-heading" className="grid gap-8 border-b border-line py-12 lg:grid-cols-12 lg:gap-10 lg:py-16">
          <div className="lg:col-span-4">
            <p className="section-label text-accent">Optional services</p>
            <h3 id="optional-services-heading" className="mt-4 text-3xl font-semibold tracking-[-0.035em] text-ink">
              Flexible infrastructure
            </h3>
            <p className="mt-4 max-w-sm text-sm leading-6 text-muted">
              For a standalone website, see the <Link className="underline underline-offset-4" href="/services/bespoke-websites/">£500 business website package</Link>. Hosting and domain management are optional. Your website, application and domain remain transferable.
            </p>
          </div>
          <div className="divide-y divide-line border-y border-line lg:col-span-8">
            {optionalServices.map((service) => (
              <div key={service.name} className="grid gap-4 py-5 sm:grid-cols-[1fr_auto] sm:items-center">
                <div className="flex gap-4">
                  <span className="mt-1 text-accent">{service.icon}</span>
                  <div>
                    <h4 className="font-semibold text-ink">{service.name}</h4>
                    <p className="mt-2 max-w-xl text-sm leading-6 text-muted">{service.details}</p>
                  </div>
                </div>
                <p className="pl-9 text-sm text-muted sm:pl-0 sm:text-right">
                  {service.prefix && <span className="mr-2">{service.prefix}</span>}
                  <strong className="text-xl text-ink">{service.price}</strong>
                  <span className="mt-1 block text-xs">{service.suffix}</span>
                </p>
              </div>
            ))}
          </div>
        </section>

        <details className="group border-b border-ink">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-5 py-4 text-base font-semibold text-ink marker:content-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
            Payment terms, ownership and support boundaries
            <ChevronDown size={18} className="shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          <div className="grid gap-8 pb-10 pt-2 md:grid-cols-2">
            <section>
              <h3 className="section-label text-accent">Payment stages</h3>
              <p className="mt-4 text-sm leading-6 text-muted">
                Websites: 50% deposit before work begins, then 50% before launch and code handover.
              </p>
              <p className="mt-3 text-sm leading-6 text-muted">
                Web applications: 50% deposit before work begins, 25% after approval of the working demonstration, then 25% before launch and code handover.
              </p>
            </section>
            <section>
              <h3 className="section-label text-accent">Every project</h3>
              <ul className="mt-2">
                <Inclusion>Tailored SEO for public-facing pages</Inclusion>
                <Inclusion>Bespoke design and development for the agreed scope</Inclusion>
                <Inclusion>Custom-code ownership after final payment</Inclusion>
                <Inclusion>Optional hosting, with no platform lock-in</Inclusion>
              </ul>
            </section>
          </div>
        </details>
      </div>
    </section>
  );
}
