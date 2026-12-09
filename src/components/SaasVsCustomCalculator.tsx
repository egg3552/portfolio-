'use client';

import { ArrowRight, Check, Copy, RotateCcw } from 'lucide-react';
import { useMemo, useState } from 'react';
import { buildContactHref, trackEvent } from '@/lib/track';
import TrackedLink from './TrackedLink';

type CurrencyCode = 'GBP' | 'USD';

const buildTiers = [
  { id: 'starter', label: 'Starter internal web app', gbp: 2500 },
  { id: 'expanded', label: 'Expanded bespoke web app', gbp: 5000 },
  { id: 'platform', label: 'Complex business platform', gbp: 10000 },
];

const USD_RATE = 1.28;

export default function SaasVsCustomCalculator() {
  const [currency, setCurrency] = useState<CurrencyCode>('GBP');
  const [seats, setSeats] = useState(15);
  const [pricePerSeat, setPricePerSeat] = useState(45);
  const [annualHikePct, setAnnualHikePct] = useState(8);
  const [tierId, setTierId] = useState('expanded');
  const [managedHosting, setManagedHosting] = useState(true);
  const [copied, setCopied] = useState(false);

  const selectedTier = buildTiers.find((t) => t.id === tierId) ?? buildTiers[1];
  const symbol = currency === 'GBP' ? '£' : '$';

  const calc = useMemo(() => {
    const buildCost = currency === 'GBP' ? selectedTier.gbp : Math.round((selectedTier.gbp * USD_RATE) / 100) * 100;
    const monthlyHosting = managedHosting ? (currency === 'GBP' ? 39 : Math.round(39 * USD_RATE)) : 0;

    const year1Saas = seats * pricePerSeat * 12;
    const year2Saas = year1Saas * (1 + annualHikePct / 100);
    const year3Saas = year2Saas * (1 + annualHikePct / 100);
    const threeYearSaas = year1Saas + year2Saas + year3Saas;
    const threeYearCustom = buildCost + monthlyHosting * 36;
    const threeYearSavings = threeYearSaas - threeYearCustom;

    // Find exact break-even month (up to 60 months)
    let cumSaas = 0;
    let cumCustom = buildCost;
    let breakEvenMonth: number | null = null;
    for (let m = 1; m <= 60; m++) {
      const yearIdx = Math.floor((m - 1) / 12);
      const monthlySaas = seats * pricePerSeat * Math.pow(1 + annualHikePct / 100, yearIdx);
      cumSaas += monthlySaas;
      cumCustom += monthlyHosting;
      if (cumSaas >= cumCustom && breakEvenMonth === null) {
        breakEvenMonth = m;
        break;
      }
    }

    return {
      buildCost,
      monthlyHosting,
      year1Saas,
      threeYearSaas,
      threeYearCustom,
      threeYearSavings,
      breakEvenMonth,
    };
  }, [annualHikePct, currency, managedHosting, pricePerSeat, seats, selectedTier.gbp]);

  const fmt = (n: number) => `${symbol}${Math.round(n).toLocaleString('en-GB')}`;

  const summaryText = useMemo(
    () =>
      [
        `Tool: SaaS Per-Seat vs Owned Software Calculator (${currency})`,
        `Team seats: ${seats} users @ ${fmt(pricePerSeat)}/seat/month (+${annualHikePct}%/yr)`,
        `3-year SaaS subscription spend: ${fmt(calc.threeYearSaas)}`,
        `Custom build (${selectedTier.label}): ${fmt(calc.buildCost)} + ${fmt(calc.monthlyHosting)}/mo hosting`,
        `3-year custom owned total: ${fmt(calc.threeYearCustom)}`,
        `Break-even month: ${calc.breakEvenMonth ? `Month ${calc.breakEvenMonth}` : '60+ months'}`,
        `3-year net savings: ${fmt(calc.threeYearSavings)}`,
        '',
        'SaaS tool(s) we are looking to replace or consolidate:',
      ].join('\n'),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [annualHikePct, calc, currency, pricePerSeat, seats, selectedTier.label],
  );

  const budgetMatch =
    selectedTier.gbp >= 10000
      ? '£10,000+ ($13k+)'
      : selectedTier.gbp >= 5000
        ? '£5,000 – £10,000 (~$6.5k – $13k)'
        : '£2,500 – £5,000 (~$3k – $6.5k)';

  const enquiryHref = buildContactHref({
    intent: 'mockup',
    pkg: 'Internal web portal / operations tool',
    budget: budgetMatch,
    notes: summaryText,
  });

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      trackEvent('saas_calculator_copy', { tier: selectedTier.id, currency });
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const reset = () => {
    setSeats(15);
    setPricePerSeat(45);
    setAnnualHikePct(8);
    setTierId('expanded');
    setManagedHosting(true);
  };

  return (
    <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-10">
      <div className="space-y-10 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ink pt-6">
          <p className="section-label text-accent">01 · Current per-seat SaaS spend</p>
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
              <label htmlFor="saas-seats" className="text-sm font-semibold text-ink">
                Paid staff seats / user licences
              </label>
              <span className="font-mono text-lg font-semibold text-accent">{seats} seats</span>
            </div>
            <input
              id="saas-seats"
              type="range"
              min={3}
              max={100}
              value={seats}
              onChange={(e) => setSeats(Number(e.target.value))}
              className="mt-3 w-full accent-[#166534]"
            />
          </div>

          <div className="border-t border-line pt-6">
            <div className="flex items-baseline justify-between gap-4">
              <label htmlFor="saas-price" className="text-sm font-semibold text-ink">
                Monthly SaaS cost per seat (combined tools)
              </label>
              <span className="font-mono text-lg font-semibold text-accent">{fmt(pricePerSeat)}/seat/mo</span>
            </div>
            <input
              id="saas-price"
              type="range"
              min={10}
              max={150}
              step={5}
              value={pricePerSeat}
              onChange={(e) => setPricePerSeat(Number(e.target.value))}
              className="mt-3 w-full accent-[#166534]"
            />
          </div>

          <div className="border-t border-line pt-6">
            <div className="flex items-baseline justify-between gap-4">
              <label htmlFor="saas-hike" className="text-sm font-semibold text-ink">
                Expected annual vendor price increase
              </label>
              <span className="font-mono text-lg font-semibold text-accent">{annualHikePct}% / yr</span>
            </div>
            <input
              id="saas-hike"
              type="range"
              min={0}
              max={20}
              value={annualHikePct}
              onChange={(e) => setAnnualHikePct(Number(e.target.value))}
              className="mt-3 w-full accent-[#166534]"
            />
          </div>
        </div>

        <fieldset className="border-t border-ink pt-6">
          <legend className="section-label text-accent">02 · Custom owned alternative</legend>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {buildTiers.map((tier) => {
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
                </button>
              );
            })}
          </div>
          <label className="mt-5 flex min-h-11 cursor-pointer items-center gap-3 text-sm text-ink">
            <input
              type="checkbox"
              checked={managedHosting}
              onChange={(e) => setManagedHosting(e.target.checked)}
              className="h-4 w-4 accent-[#166534]"
            />
            <span>Include optional managed app hosting ({fmt(currency === 'GBP' ? 39 : Math.round(39 * USD_RATE))}/month flat — unlimited seats)</span>
          </label>
        </fieldset>
      </div>

      <aside
        aria-live="polite"
        aria-label="3-year SaaS vs custom comparison"
        className="border border-ink bg-ink p-6 text-paper sm:p-8 lg:sticky lg:top-28 lg:col-span-5"
      >
        <div className="flex items-center justify-between gap-4 border-b border-paper/20 pb-4">
          <p className="section-label text-accent-light">3-year ownership comparison</p>
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-11 items-center gap-1.5 font-mono text-xs text-paper/70 hover:text-white"
          >
            <RotateCcw size={13} aria-hidden="true" />
            Reset
          </button>
        </div>

        <p className="mt-5 text-xs uppercase tracking-[0.14em] text-paper/65">
          {calc.threeYearSavings >= 0 ? '3-year net savings with custom software' : '3-year cost difference'}
        </p>
        <p className="mt-2 text-4xl font-semibold tracking-[-0.045em] text-paper-light sm:text-5xl">
          {calc.threeYearSavings >= 0 ? fmt(calc.threeYearSavings) : `-${fmt(Math.abs(calc.threeYearSavings))}`}
        </p>

        <dl className="mt-6 space-y-4 border-t border-paper/20 pt-5 text-sm">
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-paper/65">Break-even point</dt>
            <dd className="font-mono font-semibold text-accent-light">
              {calc.breakEvenMonth ? `Month ${calc.breakEvenMonth}` : '60+ months (keep SaaS)'}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-paper/65">3-year per-seat SaaS cost</dt>
            <dd className="font-mono text-paper-light">{fmt(calc.threeYearSaas)}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-paper/65">3-year custom owned cost</dt>
            <dd className="font-mono text-paper/85">{fmt(calc.threeYearCustom)}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-paper/65">Per-seat fees after launch</dt>
            <dd className="font-mono text-accent-light">{symbol}0 / user</dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-col gap-3">
          <TrackedLink
            href={enquiryHref}
            eventName="saas_calculator_to_enquiry"
            eventProps={{ location: 'saas_vs_custom_calculator', tier: selectedTier.id, currency }}
            className="inline-flex min-h-12 items-center justify-center gap-2 bg-paper px-5 text-sm font-semibold text-ink transition-colors hover:bg-accent-light"
          >
            Request a free mockup to replace SaaS
            <ArrowRight size={16} aria-hidden="true" />
          </TrackedLink>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-11 items-center justify-center gap-2 border border-paper/35 px-5 text-sm font-semibold text-paper-light transition-colors hover:border-accent-light hover:text-accent-light"
          >
            {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
            {copied ? 'Comparison copied' : 'Copy 3-year comparison'}
          </button>
        </div>
      </aside>
    </div>
  );
}
