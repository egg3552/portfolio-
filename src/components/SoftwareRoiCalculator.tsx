'use client';

import { ArrowRight, Check, Copy, RotateCcw } from 'lucide-react';
import { useMemo, useState } from 'react';
import { buildContactHref, trackEvent } from '@/lib/track';
import TrackedLink from './TrackedLink';

type CurrencyCode = 'GBP' | 'USD';

const tierOptions = [
  { id: 'starter', label: 'Starter internal web app', gbp: 2500, detail: '1 core workflow, 2 roles, PostgreSQL dashboard' },
  { id: 'expanded', label: 'Expanded multi-role app', gbp: 5000, detail: 'Multiple roles, billing or API integrations' },
  { id: 'platform', label: 'Web + mobile suite', gbp: 10000, detail: 'Full portal + companion iOS/Android apps' },
];

const USD_RATE = 1.28;

export default function SoftwareRoiCalculator() {
  const [currency, setCurrency] = useState<CurrencyCode>('GBP');
  const [staffCount, setStaffCount] = useState(8);
  const [hoursPerWeek, setHoursPerWeek] = useState(4);
  const [hourlyRate, setHourlyRate] = useState(28);
  const [tierId, setTierId] = useState('starter');
  const [copied, setCopied] = useState(false);

  const selectedTier = tierOptions.find((t) => t.id === tierId) ?? tierOptions[0];
  const symbol = currency === 'GBP' ? '£' : '$';

  const calc = useMemo(() => {
    const buildCost = currency === 'GBP' ? selectedTier.gbp : Math.round((selectedTier.gbp * USD_RATE) / 100) * 100;
    const annualHosting = currency === 'GBP' ? 39 * 12 : Math.round(39 * USD_RATE) * 12;
    const annualHoursLost = staffCount * hoursPerWeek * 48;
    const annualSpreadsheetCost = annualHoursLost * hourlyRate;
    // Conservative 65% admin time reduction from automated workflows
    const annualSavedHours = Math.round(annualHoursLost * 0.65);
    const annualSavings = Math.round(annualSpreadsheetCost * 0.65);
    const monthlySavings = Math.max(1, annualSavings / 12);
    const paybackMonths = Math.max(0.5, buildCost / monthlySavings);
    const threeYearNetSavings = annualSavings * 3 - buildCost - annualHosting * 3;

    return {
      buildCost,
      annualHosting,
      annualHoursLost,
      annualSpreadsheetCost,
      annualSavedHours,
      annualSavings,
      paybackMonths,
      threeYearNetSavings,
    };
  }, [currency, hourlyRate, hoursPerWeek, selectedTier.gbp, staffCount]);

  const fmt = (n: number) => `${symbol}${Math.round(n).toLocaleString('en-GB')}`;

  const roiSummary = useMemo(
    () =>
      [
        `Tool: Spreadsheet vs Custom Software ROI Calculator (${currency})`,
        `Team size using spreadsheets: ${staffCount} staff`,
        `Manual admin time: ${hoursPerWeek} hrs/person/week (${calc.annualHoursLost.toLocaleString('en-GB')} hrs/year)`,
        `Loaded hourly cost: ${fmt(hourlyRate)}/hr`,
        `Target build tier: ${selectedTier.label} (${fmt(calc.buildCost)})`,
        `Estimated annual spreadsheet drag: ${fmt(calc.annualSpreadsheetCost)}/year`,
        `Conservative payback (65% time saved): ~${calc.paybackMonths < 1 ? '< 1 month' : `${calc.paybackMonths.toFixed(1)} months`}`,
        `Projected 3-year net ROI: ${fmt(calc.threeYearNetSavings)}`,
        '',
        'Spreadsheet workflow we want to replace:',
      ].join('\n'),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [calc, currency, hourlyRate, hoursPerWeek, selectedTier.label, staffCount],
  );

  const budgetMatch =
    selectedTier.gbp >= 10000
      ? '£10,000+ ($13k+)'
      : selectedTier.gbp >= 5000
        ? '£5,000 – £10,000 (~$6.5k – $13k)'
        : '£2,500 – £5,000 (~$3k – $6.5k)';

  const enquiryHref = buildContactHref({
    intent: 'mockup',
    pkg: selectedTier.id === 'platform' ? 'Web + mobile app suite' : 'Internal web portal / operations tool',
    budget: budgetMatch,
    notes: roiSummary,
  });

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(roiSummary);
      setCopied(true);
      trackEvent('roi_calculator_copy', { tier: selectedTier.id, currency });
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const reset = () => {
    setStaffCount(8);
    setHoursPerWeek(4);
    setHourlyRate(28);
    setTierId('starter');
  };

  return (
    <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-10">
      <div className="space-y-10 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ink pt-6">
          <p className="section-label text-accent">01 · Currency &amp; team inputs</p>
          <div role="group" aria-label="Currency selector" className="inline-flex border border-ink">
            {(['GBP', 'USD'] as const).map((code) => (
              <button
                key={code}
                type="button"
                aria-pressed={currency === code}
                onClick={() => setCurrency(code)}
                className={`min-h-11 px-4 font-mono text-xs font-semibold transition-colors ${
                  currency === code ? 'bg-ink text-paper-light' : 'bg-paper-light text-ink hover:bg-paper'
                }`}
              >
                {code === 'GBP' ? '£ GBP' : '$ USD'}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-8 border border-line bg-paper-light p-6 sm:p-8">
          <div>
            <div className="flex items-baseline justify-between gap-4">
              <label htmlFor="roi-staff" className="text-sm font-semibold text-ink">
                Staff touching shared spreadsheets
              </label>
              <span className="font-mono text-lg font-semibold text-accent">{staffCount} people</span>
            </div>
            <input
              id="roi-staff"
              type="range"
              min={2}
              max={60}
              value={staffCount}
              onChange={(e) => setStaffCount(Number(e.target.value))}
              className="mt-3 w-full accent-[#166534]"
            />
            <p className="mt-1 text-xs text-muted">Operations, dispatch, finance or client-service staff updating trackers.</p>
          </div>

          <div className="border-t border-line pt-6">
            <div className="flex items-baseline justify-between gap-4">
              <label htmlFor="roi-hours" className="text-sm font-semibold text-ink">
                Manual spreadsheet &amp; chasing time per person / week
              </label>
              <span className="font-mono text-lg font-semibold text-accent">{hoursPerWeek} hrs/wk</span>
            </div>
            <input
              id="roi-hours"
              type="range"
              min={1}
              max={15}
              step={0.5}
              value={hoursPerWeek}
              onChange={(e) => setHoursPerWeek(Number(e.target.value))}
              className="mt-3 w-full accent-[#166534]"
            />
            <p className="mt-1 text-xs text-muted">Re-keying data, fixing broken formulas, copying updates into emails or chasing job statuses.</p>
          </div>

          <div className="border-t border-line pt-6">
            <div className="flex items-baseline justify-between gap-4">
              <label htmlFor="roi-rate" className="text-sm font-semibold text-ink">
                Average loaded hourly staff cost
              </label>
              <span className="font-mono text-lg font-semibold text-accent">{fmt(hourlyRate)}/hr</span>
            </div>
            <input
              id="roi-rate"
              type="range"
              min={15}
              max={90}
              value={hourlyRate}
              onChange={(e) => setHourlyRate(Number(e.target.value))}
              className="mt-3 w-full accent-[#166534]"
            />
            <p className="mt-1 text-xs text-muted">Include salary plus payroll taxes/benefits (typically {symbol}25–{symbol}45/hr for SMB ops teams).</p>
          </div>
        </div>

        <fieldset className="border-t border-ink pt-6">
          <legend className="section-label text-accent">02 · Target custom software tier</legend>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {tierOptions.map((tier) => {
              const active = tierId === tier.id;
              const price = currency === 'GBP' ? tier.gbp : Math.round((tier.gbp * USD_RATE) / 100) * 100;
              return (
                <button
                  key={tier.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setTierId(tier.id)}
                  className={`flex flex-col justify-between border p-4 text-left transition-colors ${
                    active ? 'border-ink bg-ink text-paper-light' : 'border-line bg-paper-light text-ink hover:border-ink'
                  }`}
                >
                  <span className="text-sm font-semibold">{tier.label}</span>
                  <span className={`mt-2 font-mono text-base font-semibold ${active ? 'text-accent-light' : 'text-accent'}`}>
                    From {fmt(price)}
                  </span>
                  <span className={`mt-2 text-xs leading-5 ${active ? 'text-paper/75' : 'text-muted'}`}>
                    {tier.detail}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>
      </div>

      <aside
        aria-live="polite"
        aria-label="Spreadsheet ROI summary"
        className="border border-ink bg-ink p-6 text-paper sm:p-8 lg:sticky lg:top-28 lg:col-span-5"
      >
        <div className="flex items-center justify-between gap-4 border-b border-paper/20 pb-4">
          <p className="section-label text-accent-light">Estimated payback &amp; 3-year ROI</p>
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-11 items-center gap-1.5 font-mono text-xs text-paper/70 hover:text-white"
          >
            <RotateCcw size={13} aria-hidden="true" />
            Reset
          </button>
        </div>

        <p className="mt-5 text-xs uppercase tracking-[0.14em] text-paper/65">Annual hidden spreadsheet cost</p>
        <p className="mt-2 text-4xl font-semibold tracking-[-0.045em] text-paper-light sm:text-5xl">
          {fmt(calc.annualSpreadsheetCost)}<span className="text-lg font-normal text-paper/65">/yr</span>
        </p>

        <dl className="mt-6 space-y-4 border-t border-paper/20 pt-5 text-sm">
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-paper/65">Payback period (65% time saved)</dt>
            <dd className="font-mono font-semibold text-accent-light">
              {calc.paybackMonths < 1 ? '< 1 month' : `${calc.paybackMonths.toFixed(1)} months`}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-paper/65">Staff hours reclaimed / year</dt>
            <dd className="font-mono text-paper-light">{calc.annualSavedHours.toLocaleString('en-GB')} hrs</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-paper/65">One-off custom build</dt>
            <dd className="font-mono text-paper/85">From {fmt(calc.buildCost)}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-paper/65">Projected 3-year net savings</dt>
            <dd className="font-mono font-semibold text-paper-light">{fmt(calc.threeYearNetSavings)}</dd>
          </div>
        </dl>

        <p className="mt-5 border-t border-paper/20 pt-4 text-xs leading-5 text-paper/60">
          Assumes 48 working weeks/year, conservative 65% admin reduction, zero per-seat fees and optional {fmt(calc.annualHosting / 12)}/mo app hosting.
        </p>

        <div className="mt-6 flex flex-col gap-3">
          <TrackedLink
            href={enquiryHref}
            eventName="roi_calculator_to_enquiry"
            eventProps={{ location: 'software_roi_calculator', tier: selectedTier.id, currency }}
            className="inline-flex min-h-12 items-center justify-center gap-2 bg-paper px-5 text-sm font-semibold text-ink transition-colors hover:bg-accent-light"
          >
            Request a free mockup for this workflow
            <ArrowRight size={16} aria-hidden="true" />
          </TrackedLink>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-11 items-center justify-center gap-2 border border-paper/35 px-5 text-sm font-semibold text-paper-light transition-colors hover:border-accent-light hover:text-accent-light"
          >
            {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
            {copied ? 'ROI summary copied' : 'Copy ROI breakdown'}
          </button>
        </div>
      </aside>
    </div>
  );
}
