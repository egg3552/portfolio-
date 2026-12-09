import certificates from '@/data/certificate.json';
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
  const parts: string[] = [
    `# ${SITE_NAME} — Complete Knowledge Base`,
    '',
    `> ${SITE_DESCRIPTION}`,
    '',
    `- URL: ${SITE_URL}/`,
    `- Founder: Matthew Alden (United Kingdom)`,
    `- Email: ${SITE_EMAIL}`,
    `- GitHub: https://github.com/egg3552`,
    `- Apple Developer: https://apps.apple.com/gb/developer/matthew-alden/id6829770604`,
    `- Updated: ${SITE_LAST_UPDATED}`,
    '',
    '## Credentials & Published Products',
    ...certificates.map(
      (c) =>
        `- ${c.name} — Issued by ${c.issuer.name} (${c.completionDate}): ${c.id}`,
    ),
    `- Frostoji Kaomoji Keyboard (Published iOS/iPadOS App): https://apps.apple.com/gb/app/frostoji-kaomoji-keyboard/id6839859173`,
    `- SoundsGood Travel (Published iOS/iPadOS App): https://apps.apple.com/gb/app/soundsgood-travel/id6829770602`,
    `- StoreVet (Open-Source App Store & Google Play Preflight CLI + MCP Server, MIT): https://github.com/egg3552/StoreVet`,
    `- SoundsGood (Live UK Travel-Planning SaaS): https://www.soundsgoodofficial.co.uk/`,
    '',
    '## Services & UK Pricing',
  ];

  for (const service of services) {
    parts.push(
      `### ${service.shortTitle} (${service.investmentLabel})`,
      `URL: ${absoluteUrl(`/services/${service.slug}/`)}`,
      '',
      service.introduction,
      '',
      `**Investment:** ${service.investmentDescription}`,
      '',
      '**Deliverables:**',
      ...service.deliverables.map((d) => `- ${d}`),
      '',
      '**FAQs:**',
      ...service.faqs.map((f) => `- **${f.question}** ${f.answer}`),
      '',
    );
  }

  parts.push('## UK Use-Case & Sector Solutions');
  for (const solution of solutions) {
    parts.push(
      `### ${solution.shortTitle} (${solution.investmentLabel})`,
      `URL: ${absoluteUrl(`/solutions/${solution.slug}/`)}`,
      '',
      solution.introduction,
      '',
      ...solution.faqs.map((f) => `- **${f.question}** ${f.answer}`),
      '',
    );
  }

  parts.push('## Portfolio & Case Studies');
  for (const project of projects) {
    parts.push(
      `### ${project.title} (${project.contextLabel})`,
      `Case study: ${absoluteUrl(`/work/${project.slug}/`)} | Live URL: ${project.live}`,
      '',
      project.summary,
      '',
      `**Problem:** ${project.problem}`,
      `**Outcome:** ${project.outcome}`,
      '',
    );
  }

  parts.push('## UK Buyer & Engineering Guides');
  for (const guide of guides) {
    parts.push(
      `### ${guide.title}`,
      `URL: ${absoluteUrl(`/guides/${guide.slug}/`)} (Updated ${guide.updatedAt})`,
      '',
      `**Key takeaway:** ${guide.directAnswer}`,
      '',
      ...guide.faqs.map((f) => `- **${f.question}** ${f.answer}`),
      '',
    );
  }

  return new Response(parts.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
