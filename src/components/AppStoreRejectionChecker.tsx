'use client';

import { AlertTriangle, ArrowRight, Check, Copy, RotateCcw, ShieldCheck } from 'lucide-react';
import { useMemo, useState } from 'react';
import { buildContactHref, trackEvent } from '@/lib/track';
import TrackedLink from './TrackedLink';

type StoreFilter = 'both' | 'ios' | 'android';

interface RiskItem {
  id: string;
  platform: 'ios' | 'android' | 'both';
  severity: 'BLOCKER' | 'HIGH';
  rule: string;
  title: string;
  detail: string;
}

const riskItems: RiskItem[] = [
  {
    id: 'ios-plist',
    platform: 'ios',
    severity: 'BLOCKER',
    rule: 'Apple 5.1.1(i) / ITMS-90683',
    title: 'Clear Info.plist purpose strings for every permission',
    detail: 'Camera, photos, location and microphone prompts explain the exact user benefit — no placeholder copy.',
  },
  {
    id: 'ios-privacy-manifest',
    platform: 'ios',
    severity: 'BLOCKER',
    rule: 'Apple ITMS-91053',
    title: 'PrivacyInfo.xcprivacy manifest declares Required Reason APIs',
    detail: 'UserDefaults, file timestamps, disk space and system boot time APIs are declared accurately.',
  },
  {
    id: 'ios-account-deletion',
    platform: 'ios',
    severity: 'BLOCKER',
    rule: 'Apple 5.1.1(v)',
    title: 'In-app account deletion available (if accounts exist)',
    detail: 'Users who can register inside the app can initiate permanent account deletion inside the app.',
  },
  {
    id: 'ios-restore-purchases',
    platform: 'ios',
    severity: 'BLOCKER',
    rule: 'Apple 3.1.1',
    title: 'Visible Restore Purchases button & subscription terms',
    detail: 'Auto-renewing subscriptions show price, renewal length, Privacy Policy, EULA and working Restore Purchases.',
  },
  {
    id: 'ios-siwa',
    platform: 'ios',
    severity: 'BLOCKER',
    rule: 'Apple 4.8',
    title: 'Sign in with Apple offered alongside third-party logins',
    detail: 'Required whenever Google, Facebook or other social sign-in providers are offered.',
  },
  {
    id: 'ios-export',
    platform: 'ios',
    severity: 'HIGH',
    rule: 'Apple Export Compliance',
    title: 'ITSAppUsesNonExemptEncryption configured in Info.plist',
    detail: 'Prevents manual encryption prompts blocking every TestFlight and production release.',
  },
  {
    id: 'ios-ipad',
    platform: 'ios',
    severity: 'HIGH',
    rule: 'Apple 2.1 / 2.4.1',
    title: 'No clipped layouts on iPad or small iPhone screens',
    detail: 'Universal builds render cleanly on iPad without broken modals or overflowing buttons.',
  },
  {
    id: 'android-targetsdk',
    platform: 'android',
    severity: 'BLOCKER',
    rule: 'Google Play API Level Policy',
    title: 'targetSdk set to API 35+ in build.gradle',
    detail: 'New submissions and updates targeting outdated Android API levels are blocked by Play Console.',
  },
  {
    id: 'android-debuggable',
    platform: 'android',
    severity: 'BLOCKER',
    rule: 'Play Security / Manifest',
    title: 'Release bundle has debuggable=false & cleartext traffic disabled',
    detail: 'AndroidManifest.xml blocks insecure HTTP and strips debug flags on release builds.',
  },
  {
    id: 'android-closed-test',
    platform: 'android',
    severity: 'BLOCKER',
    rule: 'Play Console Personal Accounts',
    title: '14-day closed test planned (new personal accounts) or Org D-U-N-S verified',
    detail: 'Avoids a surprise two-week launch delay when publishing your first Android app.',
  },
  {
    id: 'android-data-safety',
    platform: 'android',
    severity: 'HIGH',
    rule: 'Google Play Data Safety',
    title: 'Data Safety form matches actual SDKs and in-app collection',
    detail: 'Analytics, crash reporters and third-party SDK data sharing are disclosed accurately.',
  },
  {
    id: 'android-account-delete-web',
    platform: 'android',
    severity: 'BLOCKER',
    rule: 'Google Play Account Deletion Policy',
    title: 'Both in-app and public web URL provided for account deletion',
    detail: 'Play Console requires a live web deletion link in addition to in-app deletion.',
  },
  {
    id: 'both-demo-account',
    platform: 'both',
    severity: 'BLOCKER',
    rule: 'Apple 2.1 / Play App Access',
    title: 'Working reviewer demo credentials with sample data provided',
    detail: 'Reviewers can sign in immediately without OTP SMS walls or empty blank screens.',
  },
  {
    id: 'both-dev-artifacts',
    platform: 'both',
    severity: 'BLOCKER',
    rule: 'Apple 2.1 App Completeness',
    title: 'Zero localhost URLs, test Stripe keys or Lorem Ipsum copy',
    detail: 'Every API endpoint points to production HTTPS and all links/buttons perform real actions.',
  },
  {
    id: 'both-privacy-urls',
    platform: 'both',
    severity: 'HIGH',
    rule: 'Apple 5.1.1 / Play Privacy',
    title: 'Live HTTPS Privacy Policy & Support URLs published',
    detail: 'Both URLs return HTTP 200 without requiring login or showing placeholder text.',
  },
];

export default function AppStoreRejectionChecker() {
  const [filter, setFilter] = useState<StoreFilter>('both');
  const [passedIds, setPassedIds] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const visibleItems = useMemo(
    () =>
      riskItems.filter((item) => {
        if (filter === 'both') return true;
        return item.platform === 'both' || item.platform === filter;
      }),
    [filter],
  );

  const toggleItem = (id: string) => {
    setPassedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const stats = useMemo(() => {
    const total = visibleItems.length;
    const passed = visibleItems.filter((item) => passedIds.includes(item.id)).length;
    const remainingBlockers = visibleItems.filter(
      (item) => item.severity === 'BLOCKER' && !passedIds.includes(item.id),
    );
    const remainingHigh = visibleItems.filter(
      (item) => item.severity === 'HIGH' && !passedIds.includes(item.id),
    );
    const score = total === 0 ? 100 : Math.round((passed / total) * 100);
    return { total, passed, remainingBlockers, remainingHigh, score };
  }, [passedIds, visibleItems]);

  const auditReport = useMemo(() => {
    const missing = visibleItems.filter((item) => !passedIds.includes(item.id));
    const lines = [
      `Tool: App Store & Google Play Rejection Risk Checker (${filter.toUpperCase()})`,
      `Readiness score: ${stats.score}% (${stats.passed}/${stats.total} checks passed)`,
      `Unresolved BLOCKERs: ${stats.remainingBlockers.length} | HIGH risks: ${stats.remainingHigh.length}`,
      '',
      missing.length > 0 ? 'Remaining items to fix before submission:' : 'All selected pre-submission checks verified!',
      ...missing.map((item) => `- [${item.severity}] ${item.rule}: ${item.title}`),
    ];
    return lines.join('\n');
  }, [filter, passedIds, stats, visibleItems]);

  const enquiryHref = buildContactHref({
    intent: 'scope',
    pkg: 'Custom iOS or Android mobile app',
    notes: `${auditReport}\n\nTell Matthew about your app and target submission date:`,
  });

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(auditReport);
      setCopied(true);
      trackEvent('rejection_checker_copy', { filter, score: String(stats.score) });
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-10">
      <div className="space-y-8 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ink pt-6">
          <p className="section-label text-accent">01 · Filter target stores</p>
          <div role="group" aria-label="Target app store filter" className="inline-flex border border-ink">
            {([
              { id: 'both', label: 'iOS & Android' },
              { id: 'ios', label: 'Apple App Store' },
              { id: 'android', label: 'Google Play' },
            ] as const).map((opt) => (
              <button
                key={opt.id}
                type="button"
                aria-pressed={filter === opt.id}
                onClick={() => setFilter(opt.id)}
                className={`min-h-11 px-3.5 text-xs font-semibold transition-colors sm:px-4 ${
                  filter === opt.id ? 'bg-ink text-paper-light' : 'bg-paper-light text-ink hover:bg-paper'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <p className="text-sm leading-6 text-muted">
          Tick every requirement you have verified in your current build. Unchecked items appear in your risk summary.
        </p>

        <div className="divide-y divide-line border border-ink bg-paper-light">
          {visibleItems.map((item) => {
            const checked = passedIds.includes(item.id);
            return (
              <label
                key={item.id}
                className={`flex cursor-pointer items-start gap-4 p-4 transition-colors hover:bg-paper sm:p-5 ${
                  checked ? 'bg-paper/60' : ''
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleItem(item.id)}
                  className="mt-1 h-4 w-4 shrink-0 accent-[#166534]"
                />
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span
                      className={`font-mono text-[0.65rem] font-bold uppercase tracking-[0.12em] ${
                        checked ? 'text-accent' : item.severity === 'BLOCKER' ? 'text-ink' : 'text-muted'
                      }`}
                    >
                      {checked ? 'VERIFIED' : item.severity}
                    </span>
                    <span className="font-mono text-[0.65rem] uppercase tracking-[0.1em] text-muted">
                      · {item.rule}
                    </span>
                  </span>
                  <span className={`mt-1.5 block text-sm font-semibold ${checked ? 'text-muted line-through' : 'text-ink'}`}>
                    {item.title}
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-muted">{item.detail}</span>
                </span>
              </label>
            );
          })}
        </div>
      </div>

      <aside
        aria-live="polite"
        aria-label="Store readiness audit summary"
        className="border border-ink bg-ink p-6 text-paper sm:p-8 lg:sticky lg:top-28 lg:col-span-5"
      >
        <div className="flex items-center justify-between gap-4 border-b border-paper/20 pb-4">
          <p className="section-label text-accent-light">Submission readiness score</p>
          <button
            type="button"
            onClick={() => setPassedIds([])}
            className="inline-flex min-h-11 items-center gap-1.5 font-mono text-xs text-paper/70 hover:text-white"
          >
            <RotateCcw size={13} aria-hidden="true" />
            Reset
          </button>
        </div>

        <p className="mt-5 text-5xl font-semibold tracking-[-0.05em] text-paper-light">
          {stats.score}%
        </p>
        <p className="mt-2 flex items-center gap-2 text-sm font-medium text-accent-light">
          {stats.remainingBlockers.length === 0 ? (
            <>
              <ShieldCheck size={16} aria-hidden="true" />
              Zero remaining blockers
            </>
          ) : (
            <>
              <AlertTriangle size={16} aria-hidden="true" />
              {stats.remainingBlockers.length} blocker{stats.remainingBlockers.length === 1 ? '' : 's'} still unchecked
            </>
          )}
        </p>

        <dl className="mt-6 space-y-3 border-t border-paper/20 pt-5 text-sm">
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-paper/65">Checks verified</dt>
            <dd className="font-mono font-semibold text-paper-light">{stats.passed} / {stats.total}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-paper/65">Unresolved BLOCKERs</dt>
            <dd className="font-mono text-paper-light">{stats.remainingBlockers.length}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-paper/65">Unresolved HIGH risks</dt>
            <dd className="font-mono text-paper/80">{stats.remainingHigh.length}</dd>
          </div>
        </dl>

        <div className="mt-6 border border-paper/25 bg-paper/5 p-4">
          <p className="section-label text-accent-light">Automate in your repo (free, MIT)</p>
          <p className="mt-2 text-xs leading-5 text-paper/75">
            Run M.A. Studio’s local StoreVet CLI to scan Swift, Android, React Native and Flutter codebases automatically:
          </p>
          <pre className="mt-3 overflow-x-auto font-mono text-xs text-paper-light">
            <code>npx storevet .</code>
          </pre>
        </div>

        <div className="mt-6 flex flex-col gap-3">
          <TrackedLink
            href={enquiryHref}
            eventName="rejection_checker_to_enquiry"
            eventProps={{ location: 'app_store_rejection_checker', filter, score: String(stats.score) }}
            className="inline-flex min-h-12 items-center justify-center gap-2 bg-paper px-5 text-sm font-semibold text-ink transition-colors hover:bg-accent-light"
          >
            Get help fixing blockers / scoping app
            <ArrowRight size={16} aria-hidden="true" />
          </TrackedLink>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-11 items-center justify-center gap-2 border border-paper/35 px-5 text-sm font-semibold text-paper-light transition-colors hover:border-accent-light hover:text-accent-light"
          >
            {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
            {copied ? 'Audit list copied' : 'Copy remaining audit items'}
          </button>
        </div>
      </aside>
    </div>
  );
}
