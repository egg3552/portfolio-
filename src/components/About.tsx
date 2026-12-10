import { ArrowRight, Check, Code, Database, ExternalLink, Server } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import certificates from '@/data/certificate.json';
import { LINKEDIN_URL } from '@/lib/site';

const skills = [
  { category: 'Product engineering', icon: <Code size={16} aria-hidden="true" />, items: 'TypeScript · React · Next.js · Architecture' },
  { category: 'Mobile & store release', icon: <Server size={16} aria-hidden="true" />, items: 'iOS & iPadOS · Android · App Review · StoreVet' },
  { category: 'Data & workflows', icon: <Database size={16} aria-hidden="true" />, items: 'PostgreSQL · Auth & RBAC · Stripe · REST APIs' },
  { category: 'Production & SEO', icon: <Check size={16} aria-hidden="true" />, items: 'Technical SEO · Core Web Vitals · CI/CD · Docker' },
];

const credentials = [
  'Code Institute Certified Full-Stack Developer',
  '2 live App Store apps, live SaaS product, and open-source StoreVet CLI',
  'Direct founder delivery from free mockup through launch and 100% code ownership',
];

export default function About() {
  return (
    <section id="about" className="page-gutter border-t border-line bg-paper-light py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="section-label text-accent">Profile &amp; expertise</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.045em] text-ink sm:text-5xl">Meet the founder</h2>
            <p className="mt-4 max-w-sm text-base leading-relaxed text-muted">
              Founder-led in the UK — you work directly with the engineer scoping, building, and shipping your software.
            </p>

            <ul className="mt-6 border-t border-line">
              {credentials.map((credential) => (
                <li key={credential} className="flex gap-3 border-b border-line py-3 text-sm leading-6 text-ink">
                  <Check size={16} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                  <span>{credential}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-8">
            <p className="text-xl leading-relaxed tracking-[-0.015em] text-ink sm:text-2xl">
              I’m Matthew Alden, founder of M.A. Studio, publisher of{' '}
              <Link href="/work/frostoji/" className="underline underline-offset-4 hover:text-accent">
                Frostoji
              </Link>{' '}
              and{' '}
              <Link href="/work/soundsgood-travel/" className="underline underline-offset-4 hover:text-accent">
                SoundsGood Travel
              </Link>{' '}
              on the App Store, creator of{' '}
              <Link href="/work/storevet/" className="underline underline-offset-4 hover:text-accent">
                StoreVet
              </Link>
              , and co-founder of{' '}
              <Link href="/work/soundsgood/" className="underline underline-offset-4 hover:text-accent">
                SoundsGood
              </Link>
              .
            </p>
            <p className="mt-4 text-base leading-7 text-muted">
              I design and engineer complete web applications, iOS and Android apps, relational databases, and store releases end-to-end — no hand-offs or junior outsourcing.
            </p>

            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
              <a
                href="https://github.com/egg3552"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (opens in a new tab): Matthew Alden"
                className="inline-flex min-h-11 items-center gap-2 border-b border-ink text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
              >
                <Code size={16} aria-hidden="true" />
                GitHub profile
                <ExternalLink size={14} aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>

              {LINKEDIN_URL && (
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile (opens in a new tab): Matthew Alden"
                  className="inline-flex min-h-11 items-center gap-2 border-b border-line text-sm font-semibold text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  LinkedIn
                  <ExternalLink size={14} aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              )}

              <Link
                href="/work/"
                className="inline-flex min-h-11 items-center gap-2 border-b border-line text-sm font-semibold text-muted transition-colors hover:border-accent hover:text-accent"
              >
                Inspect live work
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 grid gap-5 border-t border-line pt-6 sm:grid-cols-2">
              {skills.map((skillGroup) => (
                <section key={skillGroup.category} className="border-t border-ink/30 pt-3">
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-ink">
                    <span className="text-accent">{skillGroup.icon}</span>
                    {skillGroup.category}
                  </h3>
                  <p className="mt-1.5 text-sm leading-6 text-muted">{skillGroup.items}</p>
                </section>
              ))}
            </div>

            <div id="qualifications" className="mt-8 border-t border-ink pt-6">
              <p className="section-label text-accent">Verified qualifications</p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {certificates.map((certificate) => (
                  <article
                    key={certificate.id}
                    className="flex items-center gap-4 border border-line bg-paper p-3.5"
                  >
                    <Image
                      src={certificate.image}
                      alt={`${certificate.issuer.name} — ${certificate.name}`}
                      width={certificate.imageWidth}
                      height={certificate.imageHeight}
                      sizes="96px"
                      className="h-auto w-20 shrink-0 border border-line bg-white sm:w-24"
                    />
                    <div className="min-w-0">
                      <p className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-muted">
                        {certificate.issuer.name} · {certificate.completionDate}
                      </p>
                      <h3 className="mt-1 text-sm font-semibold leading-snug text-ink">{certificate.name}</h3>
                      <a
                        href={certificate.id}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View credential (opens in a new tab): ${certificate.name}`}
                        className="mt-2 inline-flex min-h-9 items-center gap-1.5 border-b border-ink text-xs font-semibold text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
                      >
                        View credential
                        <ExternalLink size={12} aria-hidden="true" />
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
