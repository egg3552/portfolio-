import { ArrowRight, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { guides } from '@/data/guides';

export const homeFaqs = [
  {
    question: 'How much does a custom web app or website cost in the UK?',
    answer:
      'Bespoke business websites of up to five pages have a £500 fixed introductory price. Starter business web applications begin at £2,500, expanded web apps at £5,000 and complex platforms at £10,000, with every final price confirmed in a written scope.',
  },
  {
    question: 'Do you build iOS and Android apps as well as web apps?',
    answer:
      'Yes. M.A. Studio designs and builds web applications, iOS apps for iPhone and iPad, and Android apps — either as a standalone platform or connected through a shared backend and database.',
  },
  {
    question: 'Do I own the source code after my project launches?',
    answer:
      'Yes. Complete ownership of your custom code transfers after final payment. Managed hosting and domain management remain optional, with zero website-builder or platform lock-in.',
  },
  {
    question: 'Do you work with businesses across the UK?',
    answer:
      'Yes. M.A. Studio works directly with founders, independent businesses and teams across the United Kingdom, with clear written milestones and typical email replies within one business hour.',
  },
  {
    question: 'Is SEO included when you build a website or web application?',
    answer:
      'Yes. Every public-facing website and web application includes tailored on-page and technical SEO foundations — clean URLs, metadata, canonicals, XML sitemap, structured data and private dashboard noindex protection.',
  },
];

export default function HomeFaqAndGuides() {
  const featuredGuides = guides.slice(0, 3);

  return (
    <section
      id="guides-faq"
      aria-labelledby="guides-faq-heading"
      className="page-gutter border-t border-line bg-paper py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl space-y-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="section-label text-accent">Free UK tools &amp; guides</p>
            <h2
              id="guides-faq-heading"
              className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl"
            >
              Clear answers before you scope.
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-6 text-muted">
              Estimate your GBP budget, track App Store &amp; Google Play milestones, or read plain-English UK scoping guides.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              <Link
                href="/tools/"
                className="inline-flex min-h-11 items-center gap-2 border-b border-ink text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
              >
                Try free UK tools
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link
                href="/guides/"
                className="inline-flex min-h-11 items-center gap-2 border-b border-line text-sm font-semibold text-muted transition-colors hover:border-accent hover:text-accent"
              >
                All {guides.length} guides
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="space-y-8 lg:col-span-8">
            <div className="grid gap-6 sm:grid-cols-3">
              <article className="flex flex-col border border-ink bg-paper-light p-6">
                <p className="section-label text-accent">Interactive calculator</p>
                <h3 className="mt-3 text-xl font-semibold leading-snug tracking-[-0.025em] text-ink">
                  <Link href="/tools/app-cost-calculator/" className="transition-colors hover:text-accent">
                    UK App &amp; Web App Cost Calculator
                  </Link>
                </h3>
                <p className="mt-2.5 text-sm leading-6 text-muted">
                  Pick platforms, user roles, payments and integrations for a realistic GBP range tied to M.A. Studio’s tiers.
                </p>
                <Link
                  href="/tools/app-cost-calculator/"
                  className="mt-auto inline-flex min-h-11 w-fit items-center gap-2 border-b border-ink pt-4 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  Estimate your project
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </article>

              <article className="flex flex-col border border-ink bg-paper-light p-6">
                <p className="section-label text-accent">Interactive checklist</p>
                <h3 className="mt-3 text-xl font-semibold leading-snug tracking-[-0.025em] text-ink">
                  <Link href="/tools/app-launch-checklist/" className="transition-colors hover:text-accent">
                    App Store &amp; Google Play Launch Checklist
                  </Link>
                </h3>
                <p className="mt-2.5 text-sm leading-6 text-muted">
                  Track Apple Developer (£79/yr), TestFlight, Play Console testing tracks and UK privacy milestones.
                </p>
                <Link
                  href="/tools/app-launch-checklist/"
                  className="mt-auto inline-flex min-h-11 w-fit items-center gap-2 border-b border-ink pt-4 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  Open launch checklist
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </article>

              <article className="flex flex-col border border-ink bg-paper-light p-6">
                <p className="section-label text-accent">Open-source CLI &amp; MCP</p>
                <h3 className="mt-3 text-xl font-semibold leading-snug tracking-[-0.025em] text-ink">
                  <Link href="/tools/storevet/" className="transition-colors hover:text-accent">
                    StoreVet Submission Audit CLI
                  </Link>
                </h3>
                <p className="mt-2.5 text-sm leading-6 text-muted">
                  100% local CLI &amp; MCP server catching iOS and Android App Store &amp; Google Play rejection traps before review.
                </p>
                <Link
                  href="/tools/storevet/"
                  className="mt-auto inline-flex min-h-11 w-fit items-center gap-2 border-b border-ink pt-4 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  Explore StoreVet
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </article>
            </div>

            <div className="grid gap-8 border-t border-line pt-8 sm:grid-cols-3">
              {featuredGuides.map((guide) => (
                <article key={guide.slug} className="flex flex-col border-t border-line pt-5 lg:border-t lg:border-ink">
                  <p className="section-label text-muted">{guide.eyebrow}</p>
                  <h3 className="mt-3 text-lg font-semibold leading-snug tracking-[-0.02em] text-ink">
                    <Link href={`/guides/${guide.slug}/`} className="transition-colors hover:text-accent">
                      {guide.title}
                    </Link>
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted">{guide.summary}</p>
                  <Link
                    href={`/guides/${guide.slug}/`}
                    className="mt-auto inline-flex min-h-11 w-fit items-center gap-2 border-b border-ink pt-4 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    Read guide
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-10 border-t border-line pt-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="section-label text-accent">Frequently asked questions</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
              Quick answers
            </h2>
          </div>

          <div className="lg:col-span-8">
            <div className="border-t border-ink">
              {homeFaqs.map((faq) => (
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
      </div>
    </section>
  );
}
