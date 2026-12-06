import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown, Terminal } from 'lucide-react';
import Link from 'next/link';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import Navigation from '@/components/Navigation';
import {
  OG_IMAGE,
  ORGANIZATION_ID,
  PERSON_ID,
  SITE_NAME,
  WEBSITE_ID,
  absoluteUrl,
} from '@/lib/site';

const REPO_URL = 'https://github.com/egg3552/StoreVet';
const title = 'StoreVet: App Store & Play Audit CLI & MCP';
const description =
  'Open-source local CLI, MCP server and Agent Skill auditing iOS, Android, React Native and Flutter apps for App Store & Google Play rejection traps.';
const pageUrl = absoluteUrl('/tools/storevet/');

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/tools/storevet/' },
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    title,
    description,
    url: '/tools/storevet/',
    siteName: SITE_NAME,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'StoreVet — App Store and Google Play preflight audit CLI and MCP server',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [OG_IMAGE],
  },
};

const auditChecks = [
  {
    platform: 'iOS',
    category: 'Usage Descriptions',
    checks:
      'Missing or vague NS*UsageDescription keys in Info.plist or Expo app.json when Camera, Microphone, Photo Library, Location or ATT APIs appear in Swift, Obj-C, React Native or Flutter code.',
    guideline: 'Apple 5.1.1(i) / ITMS-90683',
  },
  {
    platform: 'iOS',
    category: 'Privacy Manifest',
    checks:
      'Missing or incomplete PrivacyInfo.xcprivacy (or empty reason arrays) when Required Reason APIs (UserDefaults, fileTimestamp, systemBootTime, diskSpace) are detected.',
    guideline: 'Apple Privacy Manifest / ITMS-91053',
  },
  {
    platform: 'iOS',
    category: 'Export Compliance',
    checks: 'Missing ITSAppUsesNonExemptEncryption declaration in Info.plist.',
    guideline: 'Apple Export Compliance',
  },
  {
    platform: 'iOS',
    category: 'App Transport Security',
    checks: 'Global NSAllowsArbitraryLoads = true in Info.plist permitting insecure HTTP traffic.',
    guideline: 'Apple ATS / Security',
  },
  {
    platform: 'iOS',
    category: 'Sign in with Apple',
    checks:
      'Third-party social login (Google, Facebook, GitHub) without Sign in with Apple (ASAuthorizationAppleIDProvider, expo-apple-authentication, sign_in_with_apple).',
    guideline: 'Apple 4.8',
  },
  {
    platform: 'iOS',
    category: 'Payments & IAP',
    checks:
      'StoreKit, RevenueCat, react-native-iap or in_app_purchase usage without a Restore Purchases handler; hardcoded external checkout links (Stripe, PayPal, Paddle, Gumroad).',
    guideline: 'Apple 3.1.1',
  },
  {
    platform: 'iOS',
    category: 'Account Deletion',
    checks:
      'Auth/sign-up flows (createUser, signUp, Sign in with Apple) without an in-app account deletion endpoint or flow.',
    guideline: 'Apple 5.1.1(v)',
  },
  {
    platform: 'iOS / Shared',
    category: 'Dev Artifacts',
    checks:
      'Hardcoded localhost / loopback URLs, test API keys (pk_test_, sk_test_, rzp_test_), and placeholder copy (Lorem ipsum, TBD, Test Account).',
    guideline: 'Apple 2.1',
  },
  {
    platform: 'Android',
    category: 'Manifest Security',
    checks:
      'android:debuggable="true", android:usesCleartextTraffic="true", and missing android:exported on activity, service or receiver elements with intent filters.',
    guideline: 'Google Play Security & Android 12+',
  },
  {
    platform: 'Android',
    category: 'Restricted Permissions',
    checks:
      'High-risk declarations (READ_SMS, RECEIVE_SMS, SEND_SMS, READ_CALL_LOG, QUERY_ALL_PACKAGES, ACCESS_BACKGROUND_LOCATION, MANAGE_EXTERNAL_STORAGE, REQUEST_INSTALL_PACKAGES).',
    guideline: 'Google Play Sensitive Permissions',
  },
  {
    platform: 'Android',
    category: 'Gradle Config',
    checks:
      'Outdated targetSdk (< 35), missing versionCode / versionName, and disabled R8 minification (minifyEnabled / isMinifyEnabled) on release builds in Groovy & Kotlin DSL.',
    guideline: 'Google Play Target API (API 35+)',
  },
  {
    platform: 'Cross-Platform',
    category: 'Auto-Detection',
    checks:
      'Automatically detects Swift/Xcode, Android/Gradle, React Native/Expo and Flutter projects and outputs Markdown, JSON, SARIF 2.1.0 or coloured terminal reports.',
    guideline: 'preflight_report',
  },
];

const mcpTools = [
  {
    name: 'preflight_report',
    args: '{ projectPath, format?: "markdown" | "json" | "sarif", ignore?: string[] }',
    description:
      'Auto-detects platforms, runs all applicable checks, respects .storevetrc.json and returns a severity-ranked report.',
  },
  {
    name: 'scan_ios',
    args: '{ projectPath, format?: "markdown" | "json" | "sarif", ignore?: string[] }',
    description: 'Runs all iOS App Store preflight checks.',
  },
  {
    name: 'scan_android',
    args: '{ projectPath, format?: "markdown" | "json" | "sarif", ignore?: string[] }',
    description: 'Runs all Android Google Play preflight checks.',
  },
];

const storevetFaqs = [
  {
    question: 'Does StoreVet upload my app source code or require an API key?',
    answer:
      'No. StoreVet runs 100% locally on your machine or inside your own GitHub Actions runner with zero API keys and zero external network calls.',
  },
  {
    question: 'Which mobile frameworks does StoreVet support?',
    answer:
      'StoreVet automatically detects native iOS (Swift/Xcode), native Android (Gradle Groovy & Kotlin DSL), React Native / Expo, and Flutter projects.',
  },
  {
    question: 'Can StoreVet block pull requests in GitHub Actions?',
    answer:
      'Yes. Running npx storevet . exits with status code 1 whenever BLOCKER issues are found, and supports --sarif output for inline GitHub Code Scanning annotations plus .storevetrc.json rule suppressions.',
  },
  {
    question: 'How does StoreVet work with AI coding agents like Antigravity, Claude Code, Cursor or Codex?',
    answer:
      'StoreVet ships both a stdio MCP server (npx -y storevet --mcp) exposing preflight_report, scan_ios and scan_android, and an installable Agent Skill (npx skills add egg3552/StoreVet) with Apple and Google Play policy references.',
  },
];

const storevetJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      '@id': `${pageUrl}#software`,
      name: 'StoreVet',
      description,
      url: pageUrl,
      codeRepository: REPO_URL,
      downloadUrl: REPO_URL,
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'macOS, Linux, Windows',
      softwareRequirements: 'Node.js >= 20',
      programmingLanguage: 'TypeScript',
      license: 'https://opensource.org/licenses/MIT',
      isAccessibleForFree: true,
      inLanguage: 'en-GB',
      author: { '@id': PERSON_ID },
      creator: { '@id': PERSON_ID },
      publisher: { '@id': ORGANIZATION_ID },
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'GBP',
      },
    },
    {
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: title,
      description,
      inLanguage: 'en-GB',
      isPartOf: { '@id': WEBSITE_ID },
      mainEntity: { '@id': `${pageUrl}#software` },
      breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
        { '@type': 'ListItem', position: 2, name: 'Tools', item: absoluteUrl('/tools/') },
        { '@type': 'ListItem', position: 3, name: 'StoreVet', item: pageUrl },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: storevetFaqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
  ],
};

export default function StoreVetPage() {
  return (
    <div className="min-h-[100dvh] bg-paper text-ink">
      <JsonLd data={storevetJsonLd} />
      <Navigation />
      <main id="main" tabIndex={-1} className="outline-none">
        <header className="page-gutter border-b border-ink pb-14 pt-14 sm:pb-20 sm:pt-20">
          <div className="mx-auto max-w-7xl">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2 text-sm text-muted">
                <li>
                  <Link className="border-b border-line hover:border-accent hover:text-accent" href="/">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link className="border-b border-line hover:border-accent hover:text-accent" href="/tools/">
                    Tools
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-ink">
                  StoreVet
                </li>
              </ol>
            </nav>

            <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <p className="section-label text-accent">Open-source CLI · MCP · Skill</p>
                <p className="mt-4 font-mono text-xs text-muted">MIT License · Node.js &gt;= 20 · 100% local</p>
                <Link
                  href="/tools/"
                  className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-accent"
                >
                  <ArrowLeft size={15} aria-hidden="true" />
                  All free tools
                </Link>
              </div>
              <div className="lg:col-span-8">
                <h1 className="max-w-5xl text-4xl font-semibold leading-[1.06] tracking-[-0.055em] text-ink sm:text-6xl lg:text-7xl">
                  StoreVet: catch App Store &amp; Google Play rejection traps before you submit.
                </h1>
                <p className="mt-6 max-w-3xl text-lg leading-8 text-muted sm:text-xl">
                  An open-source TypeScript CLI, local MCP server and Agent Skill built by Matthew Alden to audit Swift/Xcode, Android/Gradle, React Native/Expo and Flutter repositories in milliseconds — with zero API keys and zero network calls.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <a
                    href={REPO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center gap-2 bg-ink px-6 text-sm font-semibold text-paper-light transition-colors hover:bg-accent"
                  >
                    View StoreVet on GitHub
                    <ArrowUpRight size={16} aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                  <Link
                    href="/tools/app-launch-checklist/"
                    className="inline-flex min-h-12 items-center gap-2 border border-ink px-5 text-sm font-semibold text-ink transition-colors hover:bg-paper-light"
                  >
                    Pair with Launch Checklist
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Quickstart */}
        <section aria-labelledby="storevet-quickstart-heading" className="page-gutter py-16 sm:py-20 lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="section-label flex items-center gap-2 text-accent">
                <Terminal size={14} aria-hidden="true" />
                Quickstart
              </p>
              <h2
                id="storevet-quickstart-heading"
                className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl"
              >
                Run in one command or wire into CI &amp; MCP.
              </h2>
              <ul className="mt-6 space-y-3 border-t border-line pt-5 text-sm leading-6 text-ink">
                <li className="flex gap-2.5">
                  <Check size={16} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                  <span>Exits 1 on BLOCKERs for pull-request gates</span>
                </li>
                <li className="flex gap-2.5">
                  <Check size={16} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                  <span>Markdown, JSON, SARIF 2.1.0 and terminal output</span>
                </li>
                <li className="flex gap-2.5">
                  <Check size={16} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                  <span>Rule suppressions via .storevetrc.json or --ignore</span>
                </li>
              </ul>
            </div>

            <div className="space-y-6 lg:col-span-8">
              <div className="border border-ink bg-ink p-5 text-paper sm:p-6">
                <p className="section-label text-accent-light">01 · Run locally via CLI</p>
                <pre className="mt-4 overflow-x-auto font-mono text-xs leading-6 text-paper-light sm:text-sm">
                  <code>{`# Auto-detect iOS, Android, React Native, or Flutter
npx storevet .

# Target one platform, emit JSON/SARIF, or suppress exceptions
npx storevet . --platform ios
npx storevet . --platform android
npx storevet . --json
npx storevet . --sarif > storevet.sarif`}</code>
                </pre>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="border border-ink bg-paper-light p-5 sm:p-6">
                  <p className="section-label text-accent">02 · Install Agent Skill</p>
                  <pre className="mt-4 overflow-x-auto border border-line bg-paper p-3 font-mono text-xs leading-6 text-ink">
                    <code>{`npx skills add egg3552/StoreVet`}</code>
                  </pre>
                  <p className="mt-3 text-xs leading-5 text-muted">
                    Adds SKILL.md plus Apple &amp; Google Play policy reference tables so coding agents scan, cross-check subjective risks and apply fixes.
                  </p>
                </div>

                <div className="border border-ink bg-paper-light p-5 sm:p-6">
                  <p className="section-label text-accent">03 · Local MCP Server (stdio)</p>
                  <pre className="mt-4 overflow-x-auto border border-line bg-paper p-3 font-mono text-xs leading-6 text-ink">
                    <code>{`{
  "mcpServers": {
    "storevet": {
      "command": "npx",
      "args": ["-y", "storevet", "--mcp"]
    }
  }
}`}</code>
                  </pre>
                  <p className="mt-3 text-xs leading-5 text-muted">
                    Works with Antigravity, Claude Code, Cursor and OpenAI Codex.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* What It Checks */}
        <section
          aria-labelledby="storevet-checks-heading"
          className="page-gutter border-y border-line bg-paper-light py-16 sm:py-20 lg:py-24"
        >
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <p className="section-label text-accent">Audit coverage</p>
                <h2
                  id="storevet-checks-heading"
                  className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl"
                >
                  What StoreVet checks automatically
                </h2>
                <p className="mt-4 text-sm leading-6 text-muted">
                  Covers the most frequent automated and manual rejection triggers across Apple App Review and Google Play Console.
                </p>
              </div>
              <div className="lg:col-span-8">
                <div className="overflow-x-auto border border-ink bg-paper">
                  <table className="w-full border-collapse text-left text-sm">
                    <caption className="sr-only">StoreVet iOS and Android preflight audit checks</caption>
                    <thead>
                      <tr className="border-b border-ink bg-paper-deep">
                        <th scope="col" className="px-4 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.12em] text-ink">
                          Platform
                        </th>
                        <th scope="col" className="px-4 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.12em] text-ink">
                          Category
                        </th>
                        <th scope="col" className="px-4 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.12em] text-ink">
                          Checks performed
                        </th>
                        <th scope="col" className="px-4 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.12em] text-ink">
                          Policy
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {auditChecks.map((row) => (
                        <tr key={`${row.platform}-${row.category}`} className="border-b border-line last:border-b-0">
                          <td className="px-4 py-4 align-top font-mono text-xs font-semibold text-accent">
                            {row.platform}
                          </td>
                          <td className="px-4 py-4 align-top font-semibold text-ink">{row.category}</td>
                          <td className="px-4 py-4 align-top leading-6 text-muted">{row.checks}</td>
                          <td className="px-4 py-4 align-top font-mono text-xs text-muted">{row.guideline}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MCP Reference */}
        <section
          aria-labelledby="storevet-mcp-heading"
          className="page-gutter border-b border-ink bg-ink py-16 text-paper sm:py-20"
        >
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="section-label text-accent-light">MCP tools reference</p>
              <h2
                id="storevet-mcp-heading"
                className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-paper-light sm:text-4xl"
              >
                Three local tools over stdio.
              </h2>
            </div>
            <div className="divide-y divide-paper/20 border-y border-paper/25 lg:col-span-8">
              {mcpTools.map((tool) => (
                <div key={tool.name} className="py-5">
                  <p className="font-mono text-base font-semibold text-accent-light">{tool.name}</p>
                  <p className="mt-1 font-mono text-xs text-paper/65">{tool.args}</p>
                  <p className="mt-2.5 text-sm leading-6 text-paper/80">{tool.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section aria-labelledby="storevet-faq-heading" className="page-gutter py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="section-label text-accent">Common questions</p>
              <h2
                id="storevet-faq-heading"
                className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl"
              >
                StoreVet FAQs
              </h2>
            </div>
            <div className="lg:col-span-8">
              <div className="border-t border-ink">
                {storevetFaqs.map((faq) => (
                  <details key={faq.question} className="group border-b border-line">
                    <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-base font-semibold text-ink marker:content-none [&::-webkit-details-marker]:hidden">
                      <span>{faq.question}</span>
                      <ChevronDown
                        size={18}
                        className="shrink-0 transition-transform group-open:rotate-180"
                        aria-hidden="true"
                      />
                    </summary>
                    <p className="pb-5 pr-8 text-sm leading-7 text-muted sm:text-base">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Related Services & Tools CTA */}
        <section className="page-gutter border-t border-line bg-paper-deep py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="section-label text-accent">Need hands-on mobile help?</p>
            </div>
            <div className="lg:col-span-8">
              <h2 className="text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
                Building an iOS or Android app for the UK market?
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
                M.A. Studio builds custom iPhone and Android apps from initial screens and backend APIs through TestFlight, Google Play testing and store submission — or inspect{' '}
                <Link href="/work/frostoji/" className="font-semibold text-ink underline underline-offset-4 hover:text-accent">
                  Frostoji on the App Store
                </Link>
                .
              </p>
              <div className="mt-7 flex flex-wrap gap-4">
                <Link
                  href="/services/ios-app-development/"
                  className="inline-flex min-h-12 items-center gap-2 bg-ink px-6 text-sm font-semibold text-paper-light transition-colors hover:bg-accent"
                >
                  iOS app development
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link
                  href="/services/android-app-development/"
                  className="inline-flex min-h-12 items-center gap-2 border border-ink px-5 text-sm font-semibold text-ink transition-colors hover:bg-paper-light"
                >
                  Android app development
                </Link>
                <Link
                  href="/tools/app-cost-calculator/"
                  className="inline-flex min-h-12 items-center gap-2 border border-line px-5 text-sm font-semibold text-ink transition-colors hover:border-ink hover:bg-paper-light"
                >
                  Estimate app cost (GBP)
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
