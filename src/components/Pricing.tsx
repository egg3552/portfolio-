import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { buildContactHref } from '@/lib/track';
import TrackedLink from './TrackedLink';

interface Product {
  number: string;
  name: string;
  price: string;
  from?: boolean;
  priceNote: string;
  suitableFor: string;
  headlineItems: string[];
  detailItems: string[];
  prefillPkg: string;
  prefillBudget: string;
  ctaLabel: string;
}

const products: Product[] = [
  {
    number: '01',
    name: 'Starter internal web app',
    price: '£2,500',
    from: true,
    priceNote: 'Fixed written scope · ~$3,200 USD',
    suitableFor: 'Customer portal, booking tracker or internal operations dashboard.',
    headlineItems: [
      'Secure login, up to 2 user roles & PostgreSQL database',
      'One core workflow & admin dashboard',
      'Deployment, 30-day bug cover & 100% code ownership',
    ],
    detailItems: [
      'Responsive desktop and mobile browser UI',
      'Private search-engine blocking for logged-in routes',
      'Tailored technical SEO for public entry pages',
    ],
    prefillPkg: 'Internal web portal / operations tool',
    prefillBudget: '£2,500 – £5,000',
    ctaLabel: 'Request mockup for Starter',
  },
  {
    number: '02',
    name: 'iOS and Android apps',
    price: 'By quote',
    priceNote: 'One platform or both · free mockup first',
    suitableFor: 'Customer mobile app or field-operations companion for iPhone & Android.',
    headlineItems: [
      'Native-feel screen design & shared backend API sync',
      'TestFlight & Google Play internal test builds',
      'StoreVet compliance check & App Store / Play submission',
    ],
    detailItems: [
      'Supported devices, offline states & milestones agreed in writing',
      'Published under your own Apple (£79/yr) & Google ($25) accounts',
      '100% custom code ownership after final payment',
    ],
    prefillPkg: 'Custom iOS or Android mobile app',
    prefillBudget: '£5,000 – £10,000',
    ctaLabel: 'Request mockup for mobile',
  },
  {
    number: '03',
    name: 'Expanded bespoke web app',
    price: '£5,000',
    from: true,
    priceNote: 'Fixed written scope · ~$6,400 USD',
    suitableFor: 'Multi-role operations software with billing, reporting or API sync.',
    headlineItems: [
      'Multiple dashboards & granular role-based permissions',
      'Stripe payments, invoicing or automated notifications',
      'CRM, calendar or third-party API integrations',
    ],
    detailItems: [
      'Document & file uploads with audit history',
      'Production deployment & private route protection',
      '100% custom code ownership after final payment',
    ],
    prefillPkg: 'Internal web portal / operations tool',
    prefillBudget: '£5,000 – £10,000',
    ctaLabel: 'Request mockup for Expanded',
  },
  {
    number: '04',
    name: 'Complex business platform',
    price: '£10,000',
    from: true,
    priceNote: 'Individually quoted · ~$12,800+ USD',
    suitableFor: 'Web portal + iOS/Android suite, heavy automation or complex integrations.',
    headlineItems: [
      'Bespoke architecture & unified web + mobile backend',
      'Advanced roles, audit logs & automated CI/CD testing',
      'Infrastructure planning & 100% IP transfer',
    ],
    detailItems: [
      'Strict server-side access controls for sensitive operational data',
      'Milestones, testing & optional support confirmed in writing',
    ],
    prefillPkg: 'Web + mobile app suite',
    prefillBudget: '£10,000+',
    ctaLabel: 'Scope a custom platform',
  },
];

function Inclusion({ children }: { children: string }) {
  return (
    <li className="flex gap-2.5 border-b border-line py-2.5 text-sm leading-6 text-ink">
      <Check size={15} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
      <span>{children}</span>
    </li>
  );
}

export default function Pricing() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="page-gutter border-b border-line bg-paper py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <header className="grid gap-6 border-b border-ink pb-8 sm:pb-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="section-label text-accent">Transparent investment</p>
          </div>
          <div className="lg:col-span-8">
            <h2
              id="pricing-heading"
              className="max-w-4xl text-4xl font-semibold leading-[1.04] tracking-[-0.045em] text-ink sm:text-5xl"
            >
              Fixed-scope software pricing.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              Billed against written milestones — never open-ended retainers. Start with a free concept mockup, or{' '}
              <Link
                href="/tools/app-cost-calculator/"
                className="font-semibold text-ink underline underline-offset-4 transition-colors hover:text-accent"
              >
                estimate cost in 60 seconds
              </Link>
              .
            </p>
          </div>
        </header>

        <div className="grid border-b border-ink lg:grid-cols-2">
          {products.map((product, index) => (
            <article
              key={product.number}
              className={`border-b border-line py-8 lg:px-8 lg:py-9 ${
                index % 2 === 0 ? 'lg:border-r lg:pl-0' : 'lg:pr-0'
              } ${index > 1 ? 'lg:border-b-0' : ''}`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="section-label text-accent">Tier {product.number}</p>
                <p className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-muted">{product.priceNote}</p>
              </div>
              <div className="mt-3 flex flex-wrap items-baseline justify-between gap-4">
                <h3 className="text-2xl font-semibold leading-tight tracking-[-0.035em] text-ink sm:text-3xl">
                  {product.name}
                </h3>
                <div className="flex items-baseline gap-1.5">
                  {product.from && <span className="text-xs font-semibold uppercase tracking-wider text-muted">From</span>}
                  <span className="text-3xl font-semibold tracking-[-0.05em] text-ink sm:text-4xl">{product.price}</span>
                </div>
              </div>

              <p className="mt-3 text-sm leading-6 text-muted">{product.suitableFor}</p>

              <ul className="mt-5 border-t border-ink">
                {product.headlineItems.map((item) => (
                  <Inclusion key={item}>{item}</Inclusion>
                ))}
              </ul>

              <details className="group border-b border-line">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-muted marker:content-none hover:text-ink [&::-webkit-details-marker]:hidden">
                  More scope details
                  <span className="sr-only"> for {product.name}</span>
                  <ChevronDown size={15} className="shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <ul className="pb-2">
                  {product.detailItems.map((item) => (
                    <Inclusion key={item}>{item}</Inclusion>
                  ))}
                </ul>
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
                className="mt-5 inline-flex min-h-11 items-center justify-center gap-2.5 bg-ink px-5 py-2.5 text-sm font-semibold text-paper-light transition-colors hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                {product.ctaLabel}
                <ArrowRight size={15} className="shrink-0" aria-hidden="true" />
              </TrackedLink>
            </article>
          ))}
        </div>

        <details className="group border-b border-ink">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-5 py-4 text-sm font-semibold text-ink marker:content-none sm:text-base [&::-webkit-details-marker]:hidden">
            Optional hosting (£39/mo), payment milestones &amp; NDA terms
            <ChevronDown size={18} className="shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          <div className="grid gap-8 pb-8 pt-2 md:grid-cols-2">
            <section>
              <h3 className="section-label text-accent">Payment milestones &amp; NDA</h3>
              <p className="mt-3 text-sm leading-6 text-muted">
                50% deposit after approving the written scope, 25% on staging/TestFlight approval, 25% before launch and 100% code handover. Mutual NDAs signed on request.
              </p>
            </section>
            <section>
              <h3 className="section-label text-accent">Optional infrastructure (zero lock-in)</h3>
              <ul className="mt-2">
                <Inclusion>Managed app hosting from £39/month (SSL, backups, uptime)</Inclusion>
                <Inclusion>Standard domain management £25/year (registered in your name)</Inclusion>
                <Inclusion>Optional post-launch support retainers quoted only if needed</Inclusion>
              </ul>
            </section>
          </div>
        </details>
      </div>
    </section>
  );
}
