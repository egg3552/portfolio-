'use client';

import { ArrowUpRight, Check, Copy, RotateCcw } from 'lucide-react';
import { useMemo, useState, useSyncExternalStore } from 'react';
import { SITE_EMAIL } from '@/lib/site';

type PlatformFilter = 'both' | 'ios' | 'android';

interface ChecklistItem {
  id: string;
  phase: string;
  platform: 'both' | 'ios' | 'android';
  title: string;
  detail: string;
  leadTime?: string;
}

const STORAGE_KEY = 'ma-studio-app-launch-checklist-v1';
const STORAGE_EVENT = 'ma-studio-checklist-change';

function subscribeChecklist(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(STORAGE_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(STORAGE_EVENT, callback);
  };
}

function getChecklistSnapshot() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? '[]';
  } catch {
    return '[]';
  }
}

function getChecklistServerSnapshot() {
  return '[]';
}

const checklistItems: ChecklistItem[] = [
  // Phase 1: Accounts & UK Compliance
  {
    id: 'apple-dev-account',
    phase: '01 · Developer accounts & UK compliance',
    platform: 'ios',
    title: 'Enrol in the Apple Developer Program (£79/year)',
    detail:
      'Register under your UK Limited company (requires a free D-U-N-S number from Dun & Bradstreet) or as an individual so you own the listing directly.',
    leadTime: 'Allow 1–2 weeks for company verification',
  },
  {
    id: 'google-play-account',
    phase: '01 · Developer accounts & UK compliance',
    platform: 'android',
    title: 'Register your Google Play Console account ($25 one-off)',
    detail:
      'Complete Google’s organisation or personal identity verification early — Google requires verified business/personal details before publishing.',
    leadTime: 'Allow 3–7 days for verification',
  },
  {
    id: 'uk-privacy-policy',
    phase: '01 · Developer accounts & UK compliance',
    platform: 'both',
    title: 'Publish a UK GDPR-compliant privacy policy & support URL',
    detail:
      'Both Apple and Google require live public HTTPS URLs explaining what personal data is collected, how it is stored, and how users contact support.',
  },
  {
    id: 'uk-tax-banking',
    phase: '01 · Developer accounts & UK compliance',
    platform: 'both',
    title: 'Complete banking, tax & merchant agreements (if paid/subscriptions)',
    detail:
      'Set up Paid Applications in App Store Connect and a Google Payments Merchant Profile before enabling in-app purchases or subscriptions.',
  },

  // Phase 2: App Store Connect (iOS)
  {
    id: 'ios-privacy-labels',
    phase: '02 · App Store Connect & iOS readiness',
    platform: 'ios',
    title: 'Complete App Privacy "nutrition labels" accurately',
    detail:
      'Declare analytics, crash diagnostics, identifiers and any third-party SDK data collection honestly — mismatches commonly trigger rejections.',
  },
  {
    id: 'ios-account-deletion',
    phase: '02 · App Store Connect & iOS readiness',
    platform: 'ios',
    title: 'Verify in-app account deletion & Sign in with Apple rules',
    detail:
      'If users can create an account in-app, Apple requires an easy way to initiate account deletion inside the app. If you offer Google/social sign-in, also offer Sign in with Apple.',
  },
  {
    id: 'ios-testflight',
    phase: '02 · App Store Connect & iOS readiness',
    platform: 'ios',
    title: 'Run a TestFlight beta build on real iPhones & iPads',
    detail:
      'Test onboarding, dynamic text scaling, permissions prompts, offline behaviour and subscriptions on real hardware before App Review.',
  },
  {
    id: 'ios-review-notes',
    phase: '02 · App Store Connect & iOS readiness',
    platform: 'ios',
    title: 'Prepare App Review demo credentials & reviewer notes',
    detail:
      'Provide a working test account (without real SMS 2FA blockers) and short instructions for any non-obvious flows or hardware features.',
  },
  {
    id: 'ios-screenshots',
    phase: '02 · App Store Connect & iOS readiness',
    platform: 'ios',
    title: 'Export real iPhone & iPad screenshots and UK English listing copy',
    detail:
      'Include clear screenshots of actual app screens (not misleading mock-ups), concise subtitle, keywords and accurate age rating.',
  },

  // Phase 3: Google Play Console (Android)
  {
    id: 'android-data-safety',
    phase: '03 · Google Play Console & Android readiness',
    platform: 'android',
    title: 'Complete the Google Play Data Safety & account deletion declarations',
    detail:
      'Document every data type collected or shared, confirm encryption in transit, and link a web URL for account/data deletion requests.',
  },
  {
    id: 'android-closed-testing',
    phase: '03 · Google Play Console & Android readiness',
    platform: 'android',
    title: 'Plan closed testing requirements (personal Play accounts)',
    detail:
      'New personal Google Play accounts require at least 12 testers opted into a closed test for 14 continuous days before requesting production access. Organisation accounts are exempt.',
    leadTime: '14+ days for personal accounts',
  },
  {
    id: 'android-aab-signing',
    phase: '03 · Google Play Console & Android readiness',
    platform: 'android',
    title: 'Build a signed Android App Bundle (.aab) with Play App Signing',
    detail:
      'Target the current required Android API level, enrol in Play App Signing, and test on both compact phones and larger Android screens.',
  },
  {
    id: 'android-content-rating',
    phase: '03 · Google Play Console & Android readiness',
    platform: 'android',
    title: 'Complete content rating, target audience & permission declarations',
    detail:
      'Remove unused permissions from AndroidManifest.xml and prepare clear justification for sensitive permissions such as camera, photos or background location.',
  },
  {
    id: 'android-listing-assets',
    phase: '03 · Google Play Console & Android readiness',
    platform: 'android',
    title: 'Upload high-res icon (512×512), feature graphic (1024×500) & screenshots',
    detail:
      'Write clear UK English short (80 chars) and full descriptions explaining the exact tasks your app solves.',
  },

  // Phase 4: Pre-Release QA & Reliability
  {
    id: 'qa-offline-errors',
    phase: '04 · Pre-release QA & technical checks',
    platform: 'both',
    title: 'Test poor signal, offline recovery & declined permissions',
    detail:
      'Confirm the app shows helpful recovery states if Wi-Fi/4G drops mid-task or if a user taps "Don’t Allow" on camera, notifications or location.',
  },
  {
    id: 'qa-prod-backend',
    phase: '04 · Pre-release QA & technical checks',
    platform: 'both',
    title: 'Verify production API endpoints, SSL & server-side permissions',
    detail:
      'Ensure debug flags are off, staging URLs are removed, database backups are active, and authorisation is enforced server-side.',
  },
  {
    id: 'qa-payments-sandbox',
    phase: '04 · Pre-release QA & technical checks',
    platform: 'both',
    title: 'Test subscriptions, restore purchases & cancellation flows',
    detail:
      'Verify StoreKit / Play Billing sandbox flows, receipt validation, and that "Restore Purchases" works cleanly on a fresh reinstall.',
  },
  {
    id: 'qa-crash-monitoring',
    phase: '04 · Pre-release QA & technical checks',
    platform: 'both',
    title: 'Enable crash reporting & release-version diagnostics',
    detail:
      'Ensure crashes and API errors can be traced quickly by app version number during the first week after public launch.',
  },

  // Phase 5: Launch & Organic Discovery
  {
    id: 'launch-phased-rollout',
    phase: '05 · Launch day & post-release discovery',
    platform: 'both',
    title: 'Use a staged / phased release before full marketing push',
    detail:
      'Roll out to a small percentage of users first (or release manually after review approval) so you can pause quickly if an unexpected edge case appears.',
  },
  {
    id: 'launch-website-links',
    phase: '05 · Launch day & post-release discovery',
    platform: 'both',
    title: 'Link your Developer Website & public app landing page for SEO',
    detail:
      'Point your App Store and Google Play Developer Website fields to a fast, indexable landing page with MobileApplication JSON-LD schema.',
  },
  {
    id: 'launch-post-support',
    phase: '05 · Launch day & post-release discovery',
    platform: 'both',
    title: 'Monitor early reviews, crash logs & plan your first v1.1 patch',
    detail:
      'Keep a short bug-fix window open after launch to reply to early user feedback and ship a clean follow-up update.',
  },
];

export default function AppLaunchChecklist() {
  const [filter, setFilter] = useState<PlatformFilter>('both');
  const [copied, setCopied] = useState(false);

  const rawCompleted = useSyncExternalStore(
    subscribeChecklist,
    getChecklistSnapshot,
    getChecklistServerSnapshot,
  );

  const completedIds = useMemo(() => {
    try {
      const parsed = JSON.parse(rawCompleted);
      return Array.isArray(parsed)
        ? parsed.filter((item): item is string => typeof item === 'string')
        : [];
    } catch {
      return [];
    }
  }, [rawCompleted]);

  const persist = (next: string[]) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(STORAGE_EVENT));
    } catch {
      // ignore storage errors
    }
  };

  const toggleItem = (id: string) => {
    const next = completedIds.includes(id)
      ? completedIds.filter((item) => item !== id)
      : [...completedIds, id];
    persist(next);
  };

  const resetProgress = () => {
    persist([]);
    setCopied(false);
  };

  const visibleItems = useMemo(() => {
    if (filter === 'both') return checklistItems;
    return checklistItems.filter((item) => item.platform === 'both' || item.platform === filter);
  }, [filter]);

  const groupedPhases = useMemo(() => {
    const map = new Map<string, ChecklistItem[]>();
    for (const item of visibleItems) {
      const list = map.get(item.phase) ?? [];
      list.push(item);
      map.set(item.phase, list);
    }
    return [...map.entries()];
  }, [visibleItems]);

  const completedVisibleCount = visibleItems.filter((item) => completedIds.includes(item.id)).length;
  const percent = visibleItems.length === 0 ? 0 : Math.round((completedVisibleCount / visibleItems.length) * 100);
  const remainingItems = visibleItems.filter((item) => !completedIds.includes(item.id));

  const feeSummary =
    filter === 'ios'
      ? '£79/year (Apple Developer Program)'
      : filter === 'android'
        ? '$25 one-off (Google Play Console)'
        : '£79/year (Apple) + $25 one-off (Google Play)';

  const handleCopyRemaining = async () => {
    const lines = [
      `UK App Launch Checklist (${filter === 'both' ? 'iOS & Android' : filter.toUpperCase()})`,
      `Progress: ${completedVisibleCount}/${visibleItems.length} complete (${percent}%)`,
      '',
      remainingItems.length > 0 ? 'Remaining tasks:' : 'All visible launch tasks complete!',
      ...remainingItems.map((item) => `- [ ] ${item.title}`),
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const supportHref = `mailto:${SITE_EMAIL}?subject=${encodeURIComponent(
    `App launch support enquiry (${filter === 'both' ? 'iOS & Android' : filter.toUpperCase()})`,
  )}&body=${encodeURIComponent(
    `Target platform(s): ${filter === 'both' ? 'iOS & Android' : filter.toUpperCase()}\nChecklist progress: ${completedVisibleCount}/${visibleItems.length} complete\n\nWhere I need help:\n`,
  )}`;

  return (
    <div className="space-y-10">
      {/* Control Bar & Progress Summary */}
      <div className="grid gap-6 border border-ink bg-ink p-6 text-paper sm:p-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <p className="section-label text-accent-light">Select your target platforms</p>
          <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Platform filter">
            {(
              [
                { id: 'both', label: 'iOS & Android' },
                { id: 'ios', label: 'iOS only' },
                { id: 'android', label: 'Android only' },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(tab.id)}
                  className={`min-h-11 border px-4 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-light ${
                    active
                      ? 'border-paper bg-paper text-ink'
                      : 'border-paper/35 text-paper-light hover:border-accent-light hover:text-accent-light'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
          <p className="mt-4 font-mono text-xs text-paper/70">Store fees: {feeSummary}</p>
        </div>

        <div className="border-t border-paper/20 pt-5 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0" aria-live="polite">
          <div className="flex items-baseline justify-between gap-4">
            <p className="section-label text-paper/70">Launch readiness</p>
            <p className="font-mono text-sm font-semibold text-accent-light">
              {completedVisibleCount} / {visibleItems.length} ({percent}%)
            </p>
          </div>
          <div className="mt-3 h-2.5 w-full overflow-hidden bg-paper/20">
            <div
              className="h-full bg-accent-light transition-all duration-300"
              style={{ width: `${percent}%` }}
            />
          </div>
          <p className="mt-3 text-xs leading-5 text-paper/65">
            Progress is saved locally in your browser. Nothing is sent to a server.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 border-t border-paper/20 pt-5 lg:col-span-3 lg:flex-col lg:border-t-0 lg:pt-0">
          <button
            type="button"
            onClick={handleCopyRemaining}
            className="inline-flex min-h-11 items-center justify-center gap-2 bg-paper px-4 text-xs font-semibold text-ink transition-colors hover:bg-accent-light"
          >
            {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
            {copied ? 'Remaining tasks copied' : 'Copy remaining tasks'}
          </button>
          <button
            type="button"
            onClick={resetProgress}
            className="inline-flex min-h-11 items-center justify-center gap-2 border border-paper/35 px-4 text-xs font-semibold text-paper-light transition-colors hover:border-accent-light hover:text-accent-light"
          >
            <RotateCcw size={13} aria-hidden="true" />
            Reset progress
          </button>
        </div>
      </div>

      {/* Checklist Phases */}
      <div className="space-y-12">
        {groupedPhases.map(([phase, items]) => {
          const phaseDone = items.filter((item) => completedIds.includes(item.id)).length;
          return (
            <section key={phase} aria-label={phase} className="grid gap-6 border-t border-ink pt-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <p className="section-label text-accent">{phase}</p>
                <p className="mt-2 font-mono text-xs text-muted">
                  {phaseDone} of {items.length} completed
                </p>
              </div>
              <div className="divide-y divide-line border-y border-line bg-paper-light lg:col-span-8">
                {items.map((item) => {
                  const checked = completedIds.includes(item.id);
                  const badge =
                    item.platform === 'ios'
                      ? 'iOS'
                      : item.platform === 'android'
                        ? 'Android'
                        : 'iOS & Android';
                  return (
                    <label
                      key={item.id}
                      className="flex cursor-pointer items-start gap-4 p-5 transition-colors hover:bg-paper"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleItem(item.id)}
                        className="mt-1 h-4 w-4 shrink-0 accent-[#166534]"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <span
                            className={`text-base font-semibold tracking-[-0.015em] ${
                              checked ? 'text-muted line-through' : 'text-ink'
                            }`}
                          >
                            {item.title}
                          </span>
                          <span className="border border-line bg-paper px-2 py-0.5 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-muted">
                            {badge}
                          </span>
                        </span>
                        <span className="mt-2 block text-sm leading-6 text-muted">{item.detail}</span>
                        {item.leadTime && (
                          <span className="mt-2 inline-block font-mono text-xs text-accent">
                            Lead time: {item.leadTime}
                          </span>
                        )}
                      </span>
                    </label>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* Release Support Strip */}
      <div className="flex flex-col justify-between gap-6 border border-ink bg-paper-deep p-6 sm:flex-row sm:items-center sm:p-8">
        <div>
          <p className="section-label text-accent">Need release support?</p>
          <p className="mt-2 max-w-2xl text-base leading-7 text-ink">
            Every M.A. Studio iOS and Android build includes TestFlight / Play Console test tracks, store listing guidance and submission support.
          </p>
        </div>
        <a
          href={supportHref}
          className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 bg-ink px-6 text-sm font-semibold text-paper-light transition-colors hover:bg-accent"
        >
          Discuss your app launch
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
