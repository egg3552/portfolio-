'use client';

import { ArrowRight, Check, Copy, RotateCcw } from 'lucide-react';
import { useMemo, useState } from 'react';
import { buildContactHref, trackEvent } from '@/lib/track';
import TrackedLink from './TrackedLink';

const platformChoices = [
  { id: 'web', label: 'Web portal / SaaS MVP', baseWeeks: 3, pkg: 'Internal web portal / operations tool', budget: '£2,500 – £5,000 (~$3k – $6.5k)' },
  { id: 'ios', label: 'iOS app (iPhone & iPad)', baseWeeks: 5, pkg: 'Custom iOS or Android mobile app', budget: '£5,000 – £10,000 (~$6.5k – $13k)' },
  { id: 'android', label: 'Android mobile app', baseWeeks: 5, pkg: 'Custom iOS or Android mobile app', budget: '£5,000 – £10,000 (~$6.5k – $13k)' },
  { id: 'suite', label: 'Web portal + iOS/Android suite', baseWeeks: 8, pkg: 'Web + mobile app suite', budget: '£10,000+ ($13k+)' },
] as const;

const featureModules = [
  { id: 'auth', label: 'Multi-role auth & permissions (staff + customer)', weeks: 1 },
  { id: 'workflow', label: 'Booking, dispatch or approval status pipeline', weeks: 1.5 },
  { id: 'billing', label: 'Stripe subscriptions, deposits or invoicing', weeks: 1 },
  { id: 'integrations', label: 'CRM, calendar, email or third-party API sync', weeks: 1.5 },
  { id: 'files', label: 'Document / photo uploads & PDF exports', weeks: 1 },
  { id: 'offline', label: 'Offline field mode & background sync', weeks: 1.5 },
];

export default function MvpTimelineEstimator() {
  const [platformId, setPlatformId] = useState<(typeof platformChoices)[number]['id']>('web');
  const [selectedModules, setSelectedModules] = useState<string[]>(['auth', 'workflow']);
  const [hasSpec, setHasSpec] = useState(false);
  const [copied, setCopied] = useState(false);

  const platform = platformChoices.find((p) => p.id === platformId) ?? platformChoices[0];

  const toggleModule = (id: string) => {
    setSelectedModules((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const timeline = useMemo(() => {
    const moduleWeeks = featureModules
      .filter((m) => selectedModules.includes(m.id))
      .reduce((sum, m) => sum + m.weeks, 0);
    const discoveryWeeks = hasSpec ? 0.5 : 1;
    const storeReviewBuffer = platformId === 'web' ? 0 : 1;
    const totalMin = Math.max(3, Math.round(platform.baseWeeks + moduleWeeks + discoveryWeeks));
    const totalMax = Math.round(totalMin + 2 + storeReviewBuffer);
    const agencyMin = Math.round(totalMin * 2.1);
    const agencyMax = Math.round(totalMax * 2.4);

    const phases = [
      {
        phase: 'Week 1',
        title: 'Free concept mockup & written scope',
        detail: 'Lock down user roles, screens, PostgreSQL schema and fixed milestone pricing.',
      },
      {
        phase: `Weeks 2–${Math.max(3, Math.round(totalMin * 0.65))}`,
        title: 'Core build & staging preview',
        detail: 'Working builds with real authentication, workflows and data you can test live.',
      },
      {
        phase: `Weeks ${Math.max(4, Math.round(totalMin * 0.65) + 1)}–${totalMin}`,
        title: 'Integrations, QA & device checks',
        detail: 'End-to-end testing, permission checks, TestFlight/Play closed test or production staging.',
      },
      {
        phase: `Weeks ${totalMin}–${totalMax}`,
        title: platformId === 'web' ? 'Production launch & code handover' : 'Store review, launch & code handover',
        detail: 'Live deployment, StoreVet compliance verification and 100% custom codebase transfer.',
      },
    ];

    return { totalMin, totalMax, agencyMin, agencyMax, phases };
  }, [hasSpec, platform.baseWeeks, platformId, selectedModules]);

  const summaryText = useMemo(() => {
    const chosen = featureModules.filter((m) => selectedModules.includes(m.id)).map((m) => `- ${m.label}`);
    return [
      'Tool: MVP Scope & Launch Timeline Estimator',
      `Target platform: ${platform.label}`,
      `Studio delivery window: ${timeline.totalMin}–${timeline.totalMax} weeks (vs typical agency ${timeline.agencyMin}–${timeline.agencyMax} weeks)`,
      `Spec readiness: ${hasSpec ? 'Written brief / wireframes ready' : 'Starting from idea / current workflow'}`,
      'Selected modules:',
      ...(chosen.length > 0 ? chosen : ['- Core v1 workflow only']),
      '',
      'Ideal target launch date:',
    ].join('\n');
  }, [hasSpec, platform.label, selectedModules, timeline]);

  const enquiryHref = buildContactHref({
    intent: 'mockup',
    pkg: platform.pkg,
    budget: platform.budget,
    notes: summaryText,
  });

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      trackEvent('timeline_estimator_copy', { platform: platformId });
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-10">
      <div className="space-y-10 lg:col-span-7">
        <fieldset className="border-t border-ink pt-6">
          <legend className="section-label text-accent">01 · Version-one platform</legend>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {platformChoices.map((item) => {
              const active = platformId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setPlatformId(item.id)}
                  className={`flex min-h-20 flex-col justify-between border p-4 text-left transition-colors ${
                    active ? 'border-ink bg-ink text-paper-light' : 'border-line bg-paper-light text-ink hover:border-ink'
                  }`}
                >
                  <span className="text-sm font-semibold">{item.label}</span>
                  <span className={`mt-1.5 font-mono text-xs ${active ? 'text-accent-light' : 'text-muted'}`}>
                    Base: ~{item.baseWeeks} weeks
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="border-t border-ink pt-6">
          <legend className="section-label text-accent">02 · Core v1 modules</legend>
          <div className="mt-5 divide-y divide-line border border-line bg-paper-light">
            {featureModules.map((mod) => {
              const checked = selectedModules.includes(mod.id);
              return (
                <label key={mod.id} className="flex cursor-pointer items-center gap-4 p-4 hover:bg-paper">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleModule(mod.id)}
                    className="h-4 w-4 shrink-0 accent-[#166534]"
                  />
                  <span className="flex-1 text-sm font-medium text-ink">{mod.label}</span>
                  <span className="shrink-0 font-mono text-xs text-muted">+{mod.weeks} wk{mod.weeks === 1 ? '' : 's'}</span>
                </label>
              );
            })}
          </div>

          <label className="mt-5 flex min-h-11 cursor-pointer items-center gap-3 text-sm text-ink">
            <input
              type="checkbox"
              checked={hasSpec}
              onChange={(e) => setHasSpec(e.target.checked)}
              className="h-4 w-4 accent-[#166534]"
            />
            <span>We already have a written workflow outline or wireframes (-0.5 week discovery)</span>
          </label>
        </fieldset>

        <div className="border-t border-ink pt-6">
          <p className="section-label text-accent">Projected milestone roadmap</p>
          <ol className="mt-5 border-t border-line">
            {timeline.phases.map((item) => (
              <li key={item.title} className="grid gap-2 border-b border-line py-4 sm:grid-cols-[7rem_1fr] sm:gap-5">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-accent">
                  {item.phase}
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink">{item.title}</p>
                  <p className="mt-1 text-xs leading-5 text-muted">{item.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <aside
        aria-live="polite"
        aria-label="Estimated MVP timeline summary"
        className="border border-ink bg-ink p-6 text-paper sm:p-8 lg:sticky lg:top-28 lg:col-span-5"
      >
        <div className="flex items-center justify-between gap-4 border-b border-paper/20 pb-4">
          <p className="section-label text-accent-light">Estimated launch window</p>
          <button
            type="button"
            onClick={() => {
              setPlatformId('web');
              setSelectedModules(['auth', 'workflow']);
              setHasSpec(false);
            }}
            className="inline-flex min-h-11 items-center gap-1.5 font-mono text-xs text-paper/70 hover:text-white"
          >
            <RotateCcw size={13} aria-hidden="true" />
            Reset
          </button>
        </div>

        <p className="mt-5 text-4xl font-semibold tracking-[-0.045em] text-paper-light sm:text-5xl">
          {timeline.totalMin}–{timeline.totalMax} weeks
        </p>
        <p className="mt-2 text-sm font-medium text-accent-light">Direct founder-led delivery</p>

        <dl className="mt-6 space-y-4 border-t border-paper/20 pt-5 text-sm">
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-paper/65">Typical multi-layer agency</dt>
            <dd className="font-mono text-paper/80">{timeline.agencyMin}–{timeline.agencyMax} weeks</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-paper/65">Selected platform</dt>
            <dd className="font-mono text-paper-light">{platform.label}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-paper/65">Indicative budget tier</dt>
            <dd className="font-mono text-paper/85">{platform.budget.split(' ')[0]}+</dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-col gap-3">
          <TrackedLink
            href={enquiryHref}
            eventName="timeline_estimator_to_enquiry"
            eventProps={{ location: 'mvp_timeline_estimator', platform: platformId }}
            className="inline-flex min-h-12 items-center justify-center gap-2 bg-paper px-5 text-sm font-semibold text-ink transition-colors hover:bg-accent-light"
          >
            Request a free mockup &amp; exact schedule
            <ArrowRight size={16} aria-hidden="true" />
          </TrackedLink>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-11 items-center justify-center gap-2 border border-paper/35 px-5 text-sm font-semibold text-paper-light transition-colors hover:border-accent-light hover:text-accent-light"
          >
            {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
            {copied ? 'Timeline copied' : 'Copy milestone plan'}
          </button>
        </div>
      </aside>
    </div>
  );
}
