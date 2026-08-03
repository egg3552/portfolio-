import { ArrowRight, Check, CreditCard, Server, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';

interface Product {
  number: string;
  name: string;
  price: string;
  from?: boolean;
  priceNote: string;
  suitableFor?: string;
  listHeading: string;
  items: string[];
  includedNote?: string;
}

interface OptionalService {
  icon: ReactNode;
  name: string;
  price: string;
  prefix?: string;
  suffix: string;
  items?: string[];
  description?: string;
}

const products: Product[] = [
  {
    number: '01',
    name: 'Bespoke business website',
    price: '£500',
    priceNote: 'Fixed introductory price',
    listHeading: 'Included',
    items: [
      'A completely bespoke website',
      'Up to five public-facing pages',
      'Responsive mobile, tablet and desktop design',
      'Tailored SEO',
      'Contact forms and essential business functionality',
      'Deployment and launch',
      '30 days of post-launch bug-fix support',
      'Complete ownership of the custom website code after final payment',
      'No restrictive website builders or platform lock-in',
    ],
  },
  {
    number: '02',
    name: 'Starter business web app',
    price: '£2,500',
    from: true,
    priceNote: 'Starting price · written scope required',
    suitableFor:
      'For businesses requiring a secure customer portal, staff system, booking tracker, document portal, or internal management dashboard.',
    listHeading: 'Included starting scope',
    items: [
      'Secure user login and password recovery',
      'Up to two user roles, such as administrator and customer',
      'One bespoke dashboard',
      'One principal business function or workflow',
      'Basic database and administration controls',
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
    number: '03',
    name: 'Expanded bespoke web app',
    price: '£5,000',
    from: true,
    priceNote: 'Starting price · written scope required',
    suitableFor:
      'For products requiring broader functionality, deeper automation, or more involved business processes.',
    listHeading: 'Common requirements',
    items: [
      'Multiple dashboards or user roles',
      'Payments or subscriptions',
      'Automated emails and notifications',
      'External software or API integrations',
      'Advanced reporting',
      'Document and file management',
      'More complex business workflows',
      'Customer and staff management systems',
    ],
    includedNote:
      'Every expanded web app includes tailored SEO for its public-facing pages, responsive design, deployment, and ownership of the custom code after final payment.',
  },
  {
    number: '04',
    name: 'Complex business platform',
    price: '£10,000',
    from: true,
    priceNote: 'Individually quoted · written scope required',
    suitableFor:
      'For advanced platforms involving substantial automation, many user types, complex integrations, high user volumes, sensitive information, or extensive custom functionality.',
    listHeading: 'Every platform includes',
    items: [
      'Responsive, bespoke product design',
      'Tailored SEO for every public-facing page',
      'Secure search-engine blocking for private areas',
      'Deployment and launch',
      'Ownership of the custom platform code after final payment',
    ],
  },
];

const optionalServices: OptionalService[] = [
  {
    icon: <Server size={20} aria-hidden="true" />,
    name: 'Managed website hosting',
    price: '£19',
    suffix: 'per month',
    items: ['SSL certificate', 'Routine backups', 'Uptime monitoring', 'Basic platform maintenance'],
  },
  {
    icon: <ShieldCheck size={20} aria-hidden="true" />,
    name: 'Web application hosting',
    price: '£39',
    prefix: 'From',
    suffix: 'per month',
    description:
      'Final price depends on usage, storage, database requirements, and infrastructure.',
  },
  {
    icon: <CreditCard size={20} aria-hidden="true" />,
    name: 'Domain registration & management',
    price: '£25',
    suffix: 'per year for standard domains',
    description:
      'Premium domains and unusual extensions are charged at registrar price plus a £10 annual management fee. Domains are registered in the client’s name and remain transferable.',
  },
];

const paymentTerms = [
  {
    name: 'Websites',
    stages: ['50% deposit before work begins', '50% before launch and code handover'],
  },
  {
    name: 'Web applications',
    stages: [
      '50% deposit before work begins',
      '25% after approval of the working demonstration',
      '25% before launch and code handover',
    ],
  },
];

const promises = [
  'Every product receives tailored SEO for its public-facing pages.',
  'Every project is designed and developed specifically for the client.',
  'Clients own their custom code after final payment.',
  'Hosting is optional — clients can move without lock-in.',
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="page-gutter scroll-mt-24 border-y border-line bg-paper py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <header className="grid gap-8 border-b border-ink pb-12 lg:grid-cols-12 lg:gap-10 lg:pb-16">
          <div className="lg:col-span-4">
            <p className="section-label text-accent">M.A. Studio pricing</p>
          </div>
          <div className="lg:col-span-8">
            <h2
              id="pricing-heading"
              className="max-w-4xl text-4xl font-semibold leading-[1.04] tracking-[-0.045em] text-ink sm:text-5xl lg:text-6xl"
            >
              Serious custom work. Competitive introductory pricing.
            </h2>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted">
              Rates are deliberately positioned below typical UK custom-development pricing to offer excellent value while maintaining professional delivery. Where requirements affect cost, pricing is shown as a starting price and confirmed through a written project scope.
            </p>
          </div>
        </header>

        <div>
          {products.map((product) => (
            <article
              key={product.number}
              className="grid gap-8 border-b border-line py-12 lg:grid-cols-12 lg:gap-10 lg:py-16"
            >
              <div className="lg:col-span-4">
                <p className="section-label text-accent">Product {product.number}</p>
                <h3 className="mt-4 max-w-sm text-3xl font-semibold leading-tight tracking-[-0.035em] text-ink sm:text-4xl">
                  {product.name}
                </h3>
                <div className="mt-7 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  {product.from && (
                    <span className="text-base font-semibold text-muted">From</span>
                  )}
                  <span className="text-5xl font-semibold tracking-[-0.055em] text-ink sm:text-6xl">
                    {product.price}
                  </span>
                </div>
                <p className="section-label mt-4 max-w-xs text-muted">{product.priceNote}</p>
              </div>

              <div className="lg:col-span-8">
                {product.suitableFor && (
                  <p className="max-w-3xl text-lg leading-8 text-ink">{product.suitableFor}</p>
                )}
                <h4 className={`section-label text-accent ${product.suitableFor ? 'mt-9' : ''}`}>
                  {product.listHeading}
                </h4>
                <ul className="mt-5 grid gap-x-10 border-t border-line sm:grid-cols-2">
                  {product.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 border-b border-line py-4 text-sm leading-6 text-ink"
                    >
                      <Check size={17} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                {product.includedNote && (
                  <p className="mt-7 border-l-2 border-accent pl-5 text-sm leading-7 text-muted">
                    {product.includedNote}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>

        <section aria-labelledby="optional-services-heading" className="border-b border-ink py-16 lg:py-20">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="section-label text-accent">Optional services</p>
            </div>
            <div className="lg:col-span-8">
              <h3
                id="optional-services-heading"
                className="text-3xl font-semibold tracking-[-0.035em] text-ink sm:text-4xl"
              >
                Flexible infrastructure, without lock-in.
              </h3>
              <p className="mt-5 max-w-2xl text-base leading-7 text-muted">
                Hosting and domain management are optional. Your website, application, and domain remain transferable.
              </p>
            </div>
          </div>

          <div className="mt-12 grid border-t border-line lg:grid-cols-3">
            {optionalServices.map((service) => (
              <article
                key={service.name}
                className="border-b border-line py-8 lg:border-b-0 lg:border-r lg:px-8 lg:last:border-r-0 lg:first:pl-0 lg:last:pr-0"
              >
                <div className="text-accent">{service.icon}</div>
                <h4 className="mt-6 text-xl font-semibold tracking-[-0.025em] text-ink">
                  {service.name}
                </h4>
                <div className="mt-5 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  {service.prefix && <span className="text-sm font-semibold text-muted">{service.prefix}</span>}
                  <span className="text-4xl font-semibold tracking-[-0.045em] text-ink">{service.price}</span>
                  <span className="text-sm text-muted">{service.suffix}</span>
                </div>
                {service.items && (
                  <ul className="mt-6 space-y-3">
                    {service.items.map((item) => (
                      <li key={item} className="flex gap-3 text-sm leading-6 text-muted">
                        <Check size={15} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
                {service.description && (
                  <p className="mt-6 text-sm leading-7 text-muted">{service.description}</p>
                )}
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="payment-terms-heading" className="py-16 lg:py-20">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="section-label text-accent">Payment terms</p>
            </div>
            <div className="lg:col-span-8">
              <h3
                id="payment-terms-heading"
                className="text-3xl font-semibold tracking-[-0.035em] text-ink sm:text-4xl"
              >
                Clear milestones before work begins.
              </h3>
            </div>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="hidden lg:col-span-4 lg:block" aria-hidden="true" />
            <div className="grid gap-6 lg:col-span-8 lg:grid-cols-2">
              {paymentTerms.map((term) => (
                <article key={term.name} className="border border-line bg-paper-light p-6 sm:p-8">
                  <h4 className="text-xl font-semibold text-ink">{term.name}</h4>
                  <ol className="mt-6 space-y-5">
                    {term.stages.map((stage, index) => (
                      <li key={stage} className="flex gap-4 text-sm leading-6 text-muted">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center border border-accent font-mono text-xs text-accent">
                          {index + 1}
                        </span>
                        <span>{stage}</span>
                      </li>
                    ))}
                  </ol>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-8 grid lg:grid-cols-12 lg:gap-10">
            <p className="border-l-2 border-accent pl-5 text-sm leading-7 text-muted lg:col-start-5 lg:col-end-13 lg:pl-6">
              Any functionality outside the agreed written scope requires a separate quotation. Every web-app price is a starting price, not a promise of unlimited functionality.
            </p>
          </div>
        </section>

        <div className="grid gap-10 bg-ink px-6 py-10 text-paper-light sm:px-8 sm:py-12 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-5">
            <p className="section-label text-accent-light">Built for ownership</p>
            <h3 className="mt-4 text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">
              Your product. Your code. Your choice of host.
            </h3>
          </div>
          <div className="lg:col-span-7">
            <ul className="grid gap-x-8 sm:grid-cols-2">
              {promises.map((promise) => (
                <li key={promise} className="flex gap-3 border-b border-paper/20 py-4 text-sm leading-6 text-paper/80">
                  <Check size={17} className="mt-1 shrink-0 text-accent-light" aria-hidden="true" />
                  {promise}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs leading-6 text-paper/60">
              SEO applies to public pages promoting an application; authenticated dashboards and private areas are blocked from search indexing. Ownership covers custom project code. Third-party components, licensed assets, domains, and external services remain subject to their own terms.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-6 border-t border-line pt-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-xl font-medium leading-8 text-ink">
            Have a project in mind? Start with a written scope and a clear price.
          </p>
          <Link
            href="#contact"
            className="inline-flex min-h-12 items-center justify-center gap-3 bg-ink px-6 text-sm font-semibold text-paper-light transition-colors hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            Request a project scope
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
