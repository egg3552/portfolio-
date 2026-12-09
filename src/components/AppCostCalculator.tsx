'use client';

import { ArrowRight, ArrowUpRight, Check, Copy, RotateCcw } from 'lucide-react';
import { useMemo, useState } from 'react';
import { SITE_EMAIL } from '@/lib/site';
import { buildContactHref, trackEvent } from '@/lib/track';
import TrackedLink from './TrackedLink';

type PlatformId = 'website' | 'web-app' | 'ios' | 'android' | 'web-and-mobile';
type RoleId = 'public' | 'single' | 'two-roles' | 'multi-role';
type HostingId = 'self' | 'web-19' | 'app-39';

interface PlatformOption {
  id: PlatformId;
  label: string;
  subtitle: string;
  baseMin: number;
  baseMax: number;
  weeksMin: number;
  weeksMax: number;
  isMobile?: boolean;
  isFixedWebsite?: boolean;
}

interface RoleOption {
  id: RoleId;
  label: string;
  detail: string;
  addMin: number;
  addMax: number;
  weeks: number;
}

interface FeatureOption {
  id: string;
  label: string;
  detail: string;
  addMin: number;
  addMax: number;
  weeks: number;
}

const platforms: PlatformOption[] = [
  {
    id: 'website',
    label: 'Bespoke business website',
    subtitle: 'Up to 5 public pages, tailored SEO, no lock-in',
    baseMin: 500,
    baseMax: 500,
    weeksMin: 1,
    weeksMax: 1,
    isFixedWebsite: true,
  },
  {
    id: 'web-app',
    label: 'Custom web application',
    subtitle: 'Customer portal, booking system, dashboard or SaaS',
    baseMin: 2500,
    baseMax: 3500,
    weeksMin: 3,
    weeksMax: 5,
  },
  {
    id: 'ios',
    label: 'iOS app (iPhone & iPad)',
    subtitle: 'Native-feel mobile journeys, TestFlight & App Store',
    baseMin: 4000,
    baseMax: 6000,
    weeksMin: 4,
    weeksMax: 7,
    isMobile: true,
  },
  {
    id: 'android',
    label: 'Android app (phones & tablets)',
    subtitle: 'Customer or field-team app & Google Play rollout',
    baseMin: 4000,
    baseMax: 6000,
    weeksMin: 4,
    weeksMax: 7,
    isMobile: true,
  },
  {
    id: 'web-and-mobile',
    label: 'Web + iOS & Android suite',
    subtitle: 'Shared backend, web dashboard and mobile apps',
    baseMin: 8000,
    baseMax: 12000,
    weeksMin: 8,
    weeksMax: 12,
    isMobile: true,
  },
];

const roles: RoleOption[] = [
  {
    id: 'public',
    label: 'Public only (no user logins)',
    detail: 'Information pages, interactive tools or enquiry forms',
    addMin: 0,
    addMax: 0,
    weeks: 0,
  },
  {
    id: 'single',
    label: 'Single user role',
    detail: 'One account type (e.g. customer or member login)',
    addMin: 0,
    addMax: 500,
    weeks: 0.5,
  },
  {
    id: 'two-roles',
    label: 'Two user roles',
    detail: 'e.g. Customer portal + Administrator dashboard',
    addMin: 500,
    addMax: 1200,
    weeks: 1,
  },
  {
    id: 'multi-role',
    label: 'Multiple roles & permissions',
    detail: '3+ user types (e.g. clients, field staff, managers, admins)',
    addMin: 2000,
    addMax: 3500,
    weeks: 2,
  },
];

const features: FeatureOption[] = [
  {
    id: 'payments',
    label: 'Payments or subscriptions (Stripe / Apple / Google)',
    detail: 'Checkout, recurring billing, receipts and webhook handling',
    addMin: 900,
    addMax: 1800,
    weeks: 1,
  },
  {
    id: 'booking',
    label: 'Booking, scheduling or job-status workflow',
    detail: 'Slot availability, confirmations and tracked progress stages',
    addMin: 800,
    addMax: 1600,
    weeks: 1,
  },
  {
    id: 'notifications',
    label: 'Automated emails or push notifications',
    detail: 'Transactional alerts, reminders and status updates',
    addMin: 500,
    addMax: 1000,
    weeks: 0.5,
  },
  {
    id: 'integrations',
    label: 'External API, CRM or accounting integrations',
    detail: 'Syncing with tools your team already uses',
    addMin: 1000,
    addMax: 2200,
    weeks: 1.5,
  },
  {
    id: 'uploads',
    label: 'Photo, document or file uploads',
    detail: 'Secure cloud storage for job photos, PDFs or records',
    addMin: 600,
    addMax: 1200,
    weeks: 0.5,
  },
  {
    id: 'offline',
    label: 'Offline / patchy-signal resilience',
    detail: 'Local device persistence and sync for field teams',
    addMin: 1200,
    addMax: 2500,
    weeks: 1.5,
  },
  {
    id: 'reporting',
    label: 'Reporting & CSV/PDF exports',
    detail: 'Operational metrics, filters and downloadable records',
    addMin: 700,
    addMax: 1500,
    weeks: 1,
  },
];

function formatGbp(amount: number) {
  return `£${amount.toLocaleString('en-GB')}`;
}

export default function AppCostCalculator() {
  const [platformId, setPlatformId] = useState<PlatformId>('web-app');
  const [roleId, setRoleId] = useState<RoleId>('two-roles');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(['booking']);
  const [hostingId, setHostingId] = useState<HostingId>('app-39');
  const [includeDomain, setIncludeDomain] = useState(false);
  const [copied, setCopied] = useState(false);

  const selectedPlatform = platforms.find((p) => p.id === platformId) ?? platforms[1];
  const isFixedWebsite = Boolean(selectedPlatform.isFixedWebsite);

  const toggleFeature = (id: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const reset = () => {
    setPlatformId('web-app');
    setRoleId('two-roles');
    setSelectedFeatures(['booking']);
    setHostingId('app-39');
    setIncludeDomain(false);
    setCopied(false);
  };

  const estimate = useMemo(() => {
    const role = roles.find((r) => r.id === roleId) ?? roles[0];
    const chosenFeatures = features.filter((f) => selectedFeatures.includes(f.id));

    if (isFixedWebsite) {
      const hostingMonthly = hostingId === 'web-19' ? 19 : hostingId === 'app-39' ? 39 : 0;
      return {
        min: 500,
        max: 500,
        weeksMin: 1,
        weeksMax: 1,
        tierName: 'Bespoke business website (£500 fixed introductory package)',
        paymentTerms: '50% deposit before work begins, 50% before launch and code handover.',
        hostingMonthly,
        domainYearly: includeDomain ? 25 : 0,
        storeFees: [] as string[],
        chosenFeatures: [] as FeatureOption[],
        role,
        agencyMin: 2000,
        agencyMax: 5000,
      };
    }

    const featureMin = chosenFeatures.reduce((sum, f) => sum + f.addMin, 0);
    const featureMax = chosenFeatures.reduce((sum, f) => sum + f.addMax, 0);
    const featureWeeks = chosenFeatures.reduce((sum, f) => sum + f.weeks, 0);

    const min = Math.round((selectedPlatform.baseMin + role.addMin + featureMin) / 100) * 100;
    const max = Math.round((selectedPlatform.baseMax + role.addMax + featureMax) / 100) * 100;
    const weeksMin = Math.max(2, Math.round(selectedPlatform.weeksMin + role.weeks * 0.5 + featureWeeks * 0.6));
    const weeksMax = Math.max(weeksMin + 1, Math.round(selectedPlatform.weeksMax + role.weeks + featureWeeks));

    let tierName = 'Starter business web app (from £2,500)';
    if (selectedPlatform.id === 'ios') {
      tierName = 'Custom iOS app release (individually quoted)';
    } else if (selectedPlatform.id === 'android') {
      tierName = 'Custom Android app release (individually quoted)';
    } else if (selectedPlatform.id === 'web-and-mobile') {
      tierName = 'Multi-platform web + mobile platform (individually quoted)';
    } else if (min >= 10000) {
      tierName = 'Complex business platform (from £10,000)';
    } else if (min >= 5000) {
      tierName = 'Expanded bespoke web app (from £5,000)';
    }

    const storeFees: string[] = [];
    if (selectedPlatform.id === 'ios' || selectedPlatform.id === 'web-and-mobile') {
      storeFees.push('Apple Developer Program: £79/year (paid directly to Apple)');
    }
    if (selectedPlatform.id === 'android' || selectedPlatform.id === 'web-and-mobile') {
      storeFees.push('Google Play Console: $25 one-off (paid directly to Google)');
    }

    const hostingMonthly = hostingId === 'web-19' ? 19 : hostingId === 'app-39' ? 39 : 0;

    return {
      min,
      max,
      weeksMin,
      weeksMax,
      tierName,
      paymentTerms:
        '50% deposit before work begins, 25% after approval of the working demonstration, 25% before launch and code handover.',
      hostingMonthly,
      domainYearly: includeDomain ? 25 : 0,
      storeFees,
      chosenFeatures,
      role,
      agencyMin: Math.round((min * 2.5) / 500) * 500,
      agencyMax: Math.round((max * 3) / 500) * 500,
    };
  }, [hostingId, includeDomain, isFixedWebsite, roleId, selectedFeatures, selectedPlatform]);

  const briefText = useMemo(() => {
    const featureList =
      estimate.chosenFeatures.length > 0
        ? estimate.chosenFeatures.map((f) => `- ${f.label}`).join('\n')
        : '- Core pages / standard workflow';
    const priceRange =
      estimate.min === estimate.max
        ? formatGbp(estimate.min)
        : `${formatGbp(estimate.min)} – ${formatGbp(estimate.max)}`;

    return [
      `Platform: ${selectedPlatform.label}`,
      `Matched tier: ${estimate.tierName}`,
      `Indicative estimate: ${priceRange}`,
      `Estimated timeline: ${estimate.weeksMin}–${estimate.weeksMax} week${estimate.weeksMax === 1 ? '' : 's'}`,
      isFixedWebsite ? 'User accounts: Public website (no login)' : `User accounts: ${estimate.role.label}`,
      'Selected features:',
      featureList,
      `Hosting preference: ${
        estimate.hostingMonthly === 0
          ? 'Self-hosted (full code handover)'
          : `Optional managed hosting (from £${estimate.hostingMonthly}/month)`
      }`,
      '',
      'Ideal launch date:',
      'Who will use the product and what they need to do:',
    ].join('\n');
  }, [estimate, isFixedWebsite, selectedPlatform.label]);

  const mailtoHref = `mailto:${SITE_EMAIL}?subject=${encodeURIComponent(
    `Project estimate enquiry — ${selectedPlatform.label}`,
  )}&body=${encodeURIComponent(briefText)}`;

  const calculatorPkg =
    selectedPlatform.id === 'web-and-mobile'
      ? 'Web + mobile app suite'
      : selectedPlatform.id === 'ios' || selectedPlatform.id === 'android'
        ? 'Custom iOS or Android mobile app'
        : 'Internal web portal / operations tool';

  const calculatorBudget =
    estimate.min >= 10000
      ? '£10,000+ ($13k+)'
      : estimate.min >= 5000
        ? '£5,000 – £10,000 (~$6.5k – $13k)'
        : '£2,500 – £5,000 (~$3k – $6.5k)';

  const enquiryHref = buildContactHref({
    intent: 'mockup',
    pkg: calculatorPkg,
    budget: calculatorBudget,
    notes: briefText,
  });

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(briefText);
      setCopied(true);
      trackEvent('calculator_copy_scope', { platform: selectedPlatform.id });
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-10">
      <div className="space-y-12 lg:col-span-7">
        {/* Step 1: Platform */}
        <fieldset className="border-t border-ink pt-6">
          <legend className="section-label text-accent">01 · Platform &amp; product type</legend>
          <p className="mt-3 text-sm leading-6 text-muted">
            Choose the platform you want to launch first. If you need a 5-page business website rather than an application, select the fixed £500 option.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {platforms.map((platform) => {
              const active = platformId === platform.id;
              return (
                <button
                  key={platform.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setPlatformId(platform.id);
                    if (platform.isFixedWebsite && hostingId === 'app-39') {
                      setHostingId('web-19');
                    } else if (!platform.isFixedWebsite && hostingId === 'web-19') {
                      setHostingId('app-39');
                    }
                  }}
                  className={`flex min-h-24 flex-col justify-between border p-4 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                    active
                      ? 'border-ink bg-ink text-paper-light'
                      : 'border-line bg-paper-light text-ink hover:border-ink'
                  }`}
                >
                  <span className="text-base font-semibold tracking-[-0.02em]">{platform.label}</span>
                  <span className={`mt-2 text-xs leading-5 ${active ? 'text-paper/75' : 'text-muted'}`}>
                    {platform.subtitle}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Step 2: Roles */}
        {!isFixedWebsite && (
          <fieldset className="border-t border-ink pt-6">
            <legend className="section-label text-accent">02 · Accounts &amp; user roles</legend>
            <p className="mt-3 text-sm leading-6 text-muted">
              More user types mean extra dashboards, server-side permission checks and workflow testing.
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {roles.map((role) => {
                const active = roleId === role.id;
                return (
                  <button
                    key={role.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setRoleId(role.id)}
                    className={`flex flex-col justify-between border p-4 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                      active
                        ? 'border-ink bg-ink text-paper-light'
                        : 'border-line bg-paper-light text-ink hover:border-ink'
                    }`}
                  >
                    <span className="text-sm font-semibold">{role.label}</span>
                    <span className={`mt-1.5 text-xs leading-5 ${active ? 'text-paper/75' : 'text-muted'}`}>
                      {role.detail}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>
        )}

        {/* Step 3: Features */}
        {!isFixedWebsite && (
          <fieldset className="border-t border-ink pt-6">
            <legend className="section-label text-accent">03 · Functionality &amp; integrations</legend>
            <p className="mt-3 text-sm leading-6 text-muted">
              Select everything needed for version one. Keeping version one focused is the easiest way to launch faster and spend less.
            </p>
            <div className="mt-5 divide-y divide-line border-y border-line bg-paper-light">
              {features.map((feature) => {
                const checked = selectedFeatures.includes(feature.id);
                return (
                  <label
                    key={feature.id}
                    className="flex cursor-pointer items-start gap-4 p-4 transition-colors hover:bg-paper"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleFeature(feature.id)}
                      className="mt-1 h-4 w-4 shrink-0 accent-[#166534]"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-ink">{feature.label}</span>
                      <span className="mt-1 block text-xs leading-5 text-muted">{feature.detail}</span>
                    </span>
                    <span className="shrink-0 font-mono text-xs text-muted">
                      +{formatGbp(feature.addMin)}–{formatGbp(feature.addMax)}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        )}

        {/* Step 4: Ongoing hosting */}
        <fieldset className="border-t border-ink pt-6">
          <legend className="section-label text-accent">
            {isFixedWebsite ? '02' : '04'} · Optional hosting &amp; domain
          </legend>
          <p className="mt-3 text-sm leading-6 text-muted">
            Custom code transfers to you after final payment. Managed hosting and domains are always optional.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {[
              { id: 'self' as const, label: 'Self-hosted', price: '£0/mo to studio' },
              { id: 'web-19' as const, label: 'Website hosting', price: '£19/mo optional' },
              { id: 'app-39' as const, label: 'Web app hosting', price: 'From £39/mo' },
            ].map((option) => {
              const active = hostingId === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setHostingId(option.id)}
                  className={`border p-4 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                    active
                      ? 'border-ink bg-ink text-paper-light'
                      : 'border-line bg-paper-light text-ink hover:border-ink'
                  }`}
                >
                  <span className="block text-sm font-semibold">{option.label}</span>
                  <span className={`mt-1 block font-mono text-xs ${active ? 'text-accent-light' : 'text-muted'}`}>
                    {option.price}
                  </span>
                </button>
              );
            })}
          </div>
          <label className="mt-4 flex cursor-pointer items-center gap-3 text-sm text-ink">
            <input
              type="checkbox"
              checked={includeDomain}
              onChange={(e) => setIncludeDomain(e.target.checked)}
              className="h-4 w-4 accent-[#166534]"
            />
            <span>Include standard UK domain registration &amp; management (£25/year, registered in your name)</span>
          </label>
        </fieldset>
      </div>

      {/* Output Summary Panel */}
      <aside
        aria-live="polite"
        aria-label="Estimated project cost"
        className="border border-ink bg-ink p-6 text-paper sm:p-8 lg:sticky lg:top-28 lg:col-span-5"
      >
        <div className="flex items-center justify-between gap-4 border-b border-paper/20 pb-4">
          <p className="section-label text-accent-light">Indicative UK studio estimate</p>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 font-mono text-xs text-paper/70 transition-colors hover:text-white"
          >
            <RotateCcw size={13} aria-hidden="true" />
            Reset
          </button>
        </div>

        <p className="mt-6 text-4xl font-semibold tracking-[-0.045em] text-paper-light sm:text-5xl">
          {estimate.min === estimate.max
            ? formatGbp(estimate.min)
            : `${formatGbp(estimate.min)} – ${formatGbp(estimate.max)}`}
        </p>
        <p className="mt-3 text-sm font-medium text-accent-light">{estimate.tierName}</p>

        <dl className="mt-6 space-y-4 border-t border-paper/20 pt-5 text-sm">
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-paper/65">Typical delivery window</dt>
            <dd className="font-mono font-semibold text-paper-light">
              {estimate.weeksMin === estimate.weeksMax
                ? `~${estimate.weeksMin} week (48h option on agreed brief)`
                : `${estimate.weeksMin}–${estimate.weeksMax} weeks`}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-paper/65">Larger UK agency ballpark</dt>
            <dd className="font-mono text-paper/80">
              {formatGbp(estimate.agencyMin)} – {formatGbp(estimate.agencyMax)}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-paper/65">Optional hosting</dt>
            <dd className="font-mono text-paper/80">
              {estimate.hostingMonthly === 0 ? '£0/mo (self-hosted)' : `From £${estimate.hostingMonthly}/mo`}
            </dd>
          </div>
          {estimate.domainYearly > 0 && (
            <div className="flex items-baseline justify-between gap-4">
              <dt className="text-paper/65">Domain management</dt>
              <dd className="font-mono text-paper/80">£25/year</dd>
            </div>
          )}
        </dl>

        {estimate.storeFees.length > 0 && (
          <div className="mt-5 border-t border-paper/20 pt-4">
            <p className="section-label text-paper/65">Direct store fees</p>
            <ul className="mt-2 space-y-1.5 text-xs leading-5 text-paper/75">
              {estimate.storeFees.map((fee) => (
                <li key={fee}>{fee}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-5 border-t border-paper/20 pt-4">
          <p className="section-label text-paper/65">Included in every build</p>
          <ul className="mt-3 space-y-2 text-xs leading-5 text-paper/80">
            <li className="flex gap-2">
              <Check size={14} className="mt-0.5 shrink-0 text-accent-light" aria-hidden="true" />
              <span>Written scope &amp; fixed milestones before work begins</span>
            </li>
            <li className="flex gap-2">
              <Check size={14} className="mt-0.5 shrink-0 text-accent-light" aria-hidden="true" />
              <span>Full custom-code ownership after final payment</span>
            </li>
            <li className="flex gap-2">
              <Check size={14} className="mt-0.5 shrink-0 text-accent-light" aria-hidden="true" />
              <span>Tailored technical SEO for all public-facing pages</span>
            </li>
          </ul>
        </div>

        <p className="mt-5 border-t border-paper/20 pt-4 text-xs leading-5 text-paper/60">
          {estimate.paymentTerms} Estimates are indicative only; every final quote is confirmed in writing once requirements are reviewed.
        </p>

        <div className="mt-6 flex flex-col gap-3">
          <TrackedLink
            href={enquiryHref}
            eventName="calculator_to_enquiry"
            eventProps={{ location: 'cost_calculator', platform: selectedPlatform.id, tier: estimate.tierName }}
            className="inline-flex min-h-12 items-center justify-center gap-2 bg-paper px-5 text-sm font-semibold text-ink transition-colors hover:bg-accent-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-light"
          >
            Request a free mockup with this scope
            <ArrowRight size={16} aria-hidden="true" />
          </TrackedLink>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-11 items-center justify-center gap-2 border border-paper/35 px-5 text-sm font-semibold text-paper-light transition-colors hover:border-accent-light hover:text-accent-light"
          >
            {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
            {copied ? 'Scope summary copied' : 'Copy scope summary'}
          </button>
          <a
            href={mailtoHref}
            onClick={() => trackEvent('calculator_mailto_click', { platform: selectedPlatform.id })}
            className="inline-flex min-h-11 items-center justify-center gap-1.5 text-xs font-medium text-paper/70 underline underline-offset-4 transition-colors hover:text-white"
          >
            Or open directly in your email app
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>
      </aside>
    </div>
  );
}
