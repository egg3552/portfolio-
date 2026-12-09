import { ArrowRight, Check, ChevronDown, CreditCard, Server, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { buildContactHref } from '@/lib/track';
import TrackedLink from './TrackedLink';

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
  prefillPkg: string;
  prefillBudget: string;
  ctaLabel: string;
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
    name: 'Starter internal web app',
    price: '£2,500',
    from: true,
    priceNote: 'Starting price · written scope required',
    suitableFor:
      'For a secure customer portal, staff operations tool, booking tracker, document portal or internal management dashboard.',
    headlineItems: [
      'Secure login and password recovery',
      'Up to two user roles (e.g. staff & customer)',
      'One bespoke operations dashboard',
      'One principal business workflow',
      'PostgreSQL database and admin controls',
    ],
    detailItems: [
      'Responsive desktop and mobile browser UI',
      'Private search-engine blocking for logged-in areas',
      'Tailored technical SEO for any public entry pages',
      'Production deployment and launch',
      '30 days of post-launch bug-fix support',
      '100% ownership of the custom application code after final payment',
    ],
    prefillPkg: 'Internal web portal / operations tool',
    prefillBudget: '£2,500 – £5,000',
    ctaLabel: 'Request mockup for Starter app',
  },
  {
    number: '02',
    name: 'iOS and Android apps',
    price: 'By quote',
    priceNote: 'One platform or both · free initial mockup',
    suitableFor:
      'For a customer mobile app, mobile companion to an existing business platform, or field-operations tool for staff on the move.',
    headlineItems: [
      'First release focused on core daily tasks',
      'Native-feel screen design and backend API sync',
      'TestFlight & Google Play internal test builds',
      'App Store & Google Play submission support',
    ],
    detailItems: [
      'We agree supported devices, integrations and testing milestones in writing before work begins.',
      'Your written scope covers store review preparation, handover and optional ongoing support.',
    ],
    prefillPkg: 'Custom iOS or Android mobile app',
    prefillBudget: '£5,000 – £10,000',
    ctaLabel: 'Request mockup for mobile app',
  },
  {
    number: '03',
    name: 'Expanded bespoke web app',
    price: '£5,000',
    from: true,
    priceNote: 'Starting price · written scope required',
    suitableFor:
      'For growing teams requiring multi-role workflows, billing automation, reporting or third-party API integrations.',
    headlineItems: [
      'Multiple dashboards and role-based permissions',
      'Stripe payments, invoicing or subscriptions',
      'Automated emails and status notifications',
      'External CRM, ERP or API integrations',
      'Custom reporting and approval workflows',
    ],
    detailItems: [
      'Document and file management',
      'Customer and staff management systems',
      'Responsive bespoke product design',
      'Production deployment and launch',
      '100% ownership of the custom application code after final payment',
    ],
    prefillPkg: 'Internal web portal / operations tool',
    prefillBudget: '£5,000 – £10,000',
    ctaLabel: 'Request mockup for Expanded app',
  },
  {
    number: '04',
    name: 'Complex business platform',
    price: '£10,000',
    from: true,
    priceNote: 'Individually quoted · written scope required',
    suitableFor:
      'For multi-department software, combined web + mobile suites, complex integrations, high volumes or sensitive operational data.',
    headlineItems: [
      'Bespoke system architecture and UX design',
      'Web portal + iOS/Android shared backend',
      'Advanced roles, audit logs and integrations',
      'Automated testing and CI/CD deployment',
      'Production infrastructure planning',
    ],
    detailItems: [
      'Strict server-side access controls and private area protection',
      'Infrastructure planned around agreed usage and data requirements',
      '100% ownership of the custom platform code after final payment',
    ],
    includedNote:
      'Final scope, milestones, support and infrastructure are confirmed in writing before work begins.',
    prefillPkg: 'Web + mobile app suite',
    prefillBudget: '£10,000+',
    ctaLabel: 'Scope a custom platform',
  },
];

const optionalServices: OptionalService[] = [
  {
    icon: <ShieldCheck size={19} aria-hidden="true" />,
    name: 'Managed web application hosting',
    price: '£39',
    prefix: 'From',
    suffix: 'per month',
    details: 'SSL, automated backups, uptime monitoring and database upkeep. Final price depends on usage and infrastructure.',
  },
  {
    icon: <Server size={19} aria-hidden="true" />,
    name: 'Ongoing support & feature retainers',
    price: 'By quote',
    suffix: 'optional after launch',
    details: 'Priority maintenance, OS/store updates and iterative feature releases — only if you want ongoing studio cover.',
  },
  {
    icon: <CreditCard size={19} aria-hidden="true" />,
    name: 'Domain registration and management',
    price: '£25',
    suffix: 'per year for standard domains',
    details:
      'Domains are registered in your business’s name and remain 100% transferable at any time.',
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
      className="page-gutter border-b border-line bg-paper py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <header className="grid gap-8 border-b border-ink pb-10 sm:pb-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="section-label text-accent">Transparent investment</p>
          </div>
          <div className="lg:col-span-8">
            <h2
              id="pricing-heading"
              className="max-w-4xl text-4xl font-semibold leading-[1.04] tracking-[-0.045em] text-ink sm:text-5xl lg:text-6xl"
            >
              Fixed-scope software pricing.
            </h2>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted">
              Custom web software starts at £2,500 (~$3,200 USD), billed against written milestones — never open-ended agency retainers. Start with a free concept mockup, or{' '}
              <Link
                href="/tools/app-cost-calculator/"
                className="font-semibold text-ink underline underline-offset-4 transition-colors hover:text-accent"
              >
                estimate your build in the App Cost Calculator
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
              <p className="section-label text-accent">Tier {product.number}</p>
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
              <TrackedLink
                href={buildContactHref({
                  intent: 'mockup',
                  pkg: product.prefillPkg,
                  budget: product.prefillBudget,
                })}
                eventProps={{
                  location: 'pricing_card',
                  label: product.ctaLabel,
                  tier: product.name,
                  intent: 'mockup',
                }}
                aria-label={`${product.ctaLabel}: ${product.name}`}
                className="mt-6 inline-flex min-h-12 items-center justify-center gap-3 bg-ink px-5 py-3 text-sm font-semibold text-paper-light transition-colors hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                {product.ctaLabel}
                <ArrowRight size={16} className="shrink-0" aria-hidden="true" />
              </TrackedLink>
            </article>
          ))}
        </div>

        <section aria-labelledby="optional-services-heading" className="grid gap-8 border-b border-line py-12 lg:grid-cols-12 lg:gap-10 lg:py-16">
          <div className="lg:col-span-4">
            <p className="section-label text-accent">Optional infrastructure</p>
            <h3 id="optional-services-heading" className="mt-4 text-3xl font-semibold tracking-[-0.035em] text-ink">
              Zero platform lock-in
            </h3>
            <p className="mt-4 max-w-sm text-sm leading-6 text-muted">
              Unsure which tier fits? Start with a{' '}
              <TrackedLink
                href={buildContactHref({ intent: 'mockup' })}
                eventProps={{ location: 'pricing_optional_link', label: 'free concept mockup', intent: 'mockup' }}
                className="font-semibold text-ink underline underline-offset-4 hover:text-accent"
              >
                free concept mockup
              </TrackedLink>{' '}
              and written scope before committing. Hosting and support remain completely optional.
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
            Payment milestones, code ownership and NDA terms
            <ChevronDown size={18} className="shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          <div className="grid gap-8 pb-10 pt-2 md:grid-cols-2">
            <section>
              <h3 className="section-label text-accent">Payment stages</h3>
              <p className="mt-4 text-sm leading-6 text-muted">
                Web &amp; mobile applications: 50% deposit once you approve the written scope, 25% after approving the working staging/TestFlight build, then 25% before launch and full code handover.
              </p>
              <p className="mt-3 text-sm leading-6 text-muted">
                Mutual NDAs are gladly signed before reviewing internal workflows or proprietary operational data.
              </p>
            </section>
            <section>
              <h3 className="section-label text-accent">Every build includes</h3>
              <ul className="mt-2">
                <Inclusion>Free initial concept mockup and written scope before deposit</Inclusion>
                <Inclusion>Bespoke design and engineering for the agreed workflow</Inclusion>
                <Inclusion>100% custom-code ownership after final payment</Inclusion>
                <Inclusion>Optional hosting, with zero proprietary lock-in</Inclusion>
              </ul>
            </section>
          </div>
        </details>
      </div>
    </section>
  );
}
