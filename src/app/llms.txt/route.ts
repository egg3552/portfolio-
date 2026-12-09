import { guides } from '@/data/guides';
import { projects } from '@/data/projects';
import { services } from '@/data/services';
import { solutions } from '@/data/solutions';
import {
  SITE_DESCRIPTION,
  SITE_EMAIL,
  SITE_LAST_UPDATED,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
} from '@/lib/site';

export const dynamic = 'force-static';

export function GET() {
  const lines: string[] = [
    `# ${SITE_NAME}`,
    '',
    `> ${SITE_DESCRIPTION}`,
    '',
    `M.A. Studio is a founder-led UK software and web development studio run by Matthew Alden (Code Institute Certified Full-Stack Developer). Clients work directly with Matthew on custom web applications, iOS apps, Android apps, bespoke business websites and tailored technical SEO — with clear written scopes, optional hosting and complete custom-code ownership after final payment.`,
    '',
    '## Key Facts',
    `- Canonical site: ${SITE_URL}/`,
    '- Location / market: United Kingdom (en-GB, GBP pricing)',
    `- Founder: Matthew Alden (GitHub: https://github.com/egg3552 | Apple Developer: https://apps.apple.com/gb/developer/matthew-alden/id6829770604)`,
    `- Contact: ${SITE_EMAIL}`,
    '- Bespoke business websites: £500 fixed introductory price (up to 5 pages, tailored SEO, optional £19/mo hosting)',
    '- Custom web applications: Starter from £2,500 · Expanded from £5,000 · Complex platforms from £10,000 (optional hosting from £39/mo)',
    '- iOS & Android mobile apps: Quoted by scope around screens, backend APIs, TestFlight / Play Console testing and store submission',
    '- Ownership: 100% custom source code transfers to the client after final payment; zero website-builder lock-in',
    `- Last updated: ${SITE_LAST_UPDATED}`,
    '',
    '## Core Services',
    `- [All Services](${absoluteUrl('/services/')}): Overview of UK web, iOS, Android, bespoke website and tailored SEO scopes.`,
    ...services.map(
      (s) =>
        `- [${s.shortTitle}](${absoluteUrl(`/services/${s.slug}/`)}): ${s.investmentLabel} — ${s.metaDescription}`,
    ),
    '',
    '## UK Industry & Use-Case Solutions',
    `- [All UK Solutions](${absoluteUrl('/solutions/')}): Scopes by business need and UK sector.`,
    ...solutions.map(
      (s) =>
        `- [${s.shortTitle}](${absoluteUrl(`/solutions/${s.slug}/`)}): ${s.investmentLabel} — ${s.metaDescription}`,
    ),
    '',
    '## Portfolio & Case Studies',
    `- [All Work](${absoluteUrl('/work/')}): Live products, open-source developer tools and labelled business concepts.`,
    ...projects.map(
      (p) =>
        `- [${p.title}](${absoluteUrl(`/work/${p.slug}/`)}) (${p.contextLabel}): ${p.summary} Live URL: ${p.live}`,
    ),
    '',
    '## Free UK Planning Tools',
    `- [Tools Hub](${absoluteUrl('/tools/')}): Free no-signup software & mobile app planning tools.`,
    `- [UK App & Web App Cost Calculator](${absoluteUrl('/tools/app-cost-calculator/')}): Interactive GBP budget & timeline estimator mapped to M.A. Studio tiers.`,
    `- [App Store & Google Play Launch Tracker](${absoluteUrl('/tools/app-launch-checklist/')}): Interactive 21-task iOS/Android launch tracker (Apple £79/yr, Google Play $25, GDPR, TestFlight & Play Console closed testing).`,
    `- [Spreadsheet vs. Custom Software ROI Calculator](${absoluteUrl('/tools/software-roi-calculator/')}): Calculates hidden annual spreadsheet admin cost, payback months and 3-year ROI in GBP/USD.`,
    `- [SaaS Per-Seat vs. Owned Software Calculator](${absoluteUrl('/tools/saas-vs-custom-calculator/')}): Compares 3-year per-seat SaaS rent against custom owned software with break-even month.`,
    `- [App Store & Google Play Rejection Risk Checker](${absoluteUrl('/tools/app-store-rejection-checker/')}): Interactive 15-point Apple App Review & Google Play pre-submission blocker audit paired with StoreVet CLI.`,
    `- [MVP Scope & Launch Timeline Estimator](${absoluteUrl('/tools/mvp-timeline-estimator/')}): Week-by-week milestone planner comparing founder-led delivery vs. agency schedules.`,
    '',
    '## UK Buyer & Engineering Guides',
    `- [All Guides](${absoluteUrl('/guides/')}): Plain-English UK scoping, pricing, platform and technical SEO guides.`,
    ...guides.map(
      (g) =>
        `- [${g.title}](${absoluteUrl(`/guides/${g.slug}/`)}): ${g.directAnswer}`,
    ),
    '',
    '## Full Knowledge Base',
    `- [llms-full.txt](${absoluteUrl('/llms-full.txt')}): Complete single-file Markdown version of M.A. Studio services, pricing, case studies, tools and guide answers.`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
