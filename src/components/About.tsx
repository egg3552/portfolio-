import { ArrowRight, Check, Code, Database, ExternalLink, Server } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import certificates from '@/data/certificate.json';
import { LINKEDIN_URL } from '@/lib/site';

const skills = [
  { category: 'Product engineering', icon: <Code size={18} aria-hidden="true" />, items: ['TypeScript', 'React', 'Next.js', 'Application architecture'] },
  { category: 'Mobile & store release', icon: <Server size={18} aria-hidden="true" />, items: ['iOS & iPadOS', 'Android & Play Console', 'App Review compliance', 'StoreVet CLI & MCP'] },
  { category: 'Data & workflows', icon: <Database size={18} aria-hidden="true" />, items: ['PostgreSQL', 'Authentication & RBAC', 'Stripe billing', 'Django & REST APIs'] },
  { category: 'Production & SEO', icon: <Check size={18} aria-hidden="true" />, items: ['Tailored technical SEO', 'Core Web Vitals', 'GitHub Actions', 'Testing & Docker'] },
];

const credentials = [
  'Code Institute Certified Full-Stack Developer',
  'Publisher of Frostoji Kaomoji Keyboard and SoundsGood Travel on the Apple App Store',
  'Creator of StoreVet, an open-source App Store & Google Play preflight CLI and MCP server',
  'Co-founder and engineer of the live SoundsGood travel-planning SaaS product',
  'Direct founder involvement from written scope through production launch and code handover',
];

export default function About() {
  return (
    <section id="about" className="page-gutter border-t border-line bg-paper-light py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="section-label text-accent">Profile &amp; expertise</p>
            <h2 className="mt-5 text-4xl font-semibold tracking-[-0.045em] text-ink sm:text-5xl">Meet the founder</h2>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-muted">
              M.A. Studio is founder-led in the United Kingdom, so you work directly with the person designing and building your product.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="grid gap-12 xl:grid-cols-[1.25fr_0.75fr]">
              <div>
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
                <p className="mt-7 text-base leading-7 text-muted">
                  Trained and certified by the Code Institute, I build complete web applications, mobile apps and bespoke UK business websites from the ground up — from responsive interface design and technical SEO through server-side logic, relational databases and store submission.
                </p>

                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                  <a
                    href="https://github.com/egg3552"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile (opens in a new tab): Matthew Alden"
                    className="inline-flex min-h-11 items-center gap-2 border-b border-ink text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
                  >
                    <Code size={17} aria-hidden="true" />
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

                <ul className="mt-10 border-t border-line">
                  {credentials.map((credential) => (
                    <li key={credential} className="flex gap-4 border-b border-line py-4 text-sm leading-6 text-ink">
                      <Check size={17} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                      {credential}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-8">
                {skills.map((skillGroup) => (
                  <section key={skillGroup.category} className="border-t border-ink/40 pt-4">
                    <h3 className="flex items-center gap-2 text-sm font-semibold text-ink">
                      <span className="text-accent">{skillGroup.icon}</span>
                      {skillGroup.category}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-muted">{skillGroup.items.join(' · ')}</p>
                  </section>
                ))}
              </div>
            </div>

            <div id="qualifications" className="mt-16 sm:mt-20">
              <div className="mb-6 flex items-end justify-between gap-4 border-b border-ink pb-4">
                <div>
                  <p className="section-label text-accent">Qualifications</p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-ink">Professional certification</h3>
                </div>
              </div>

              {certificates.map((certificate) => (
                <article key={certificate.id} className="grid gap-7 border-b border-line py-7 sm:grid-cols-[180px_1fr] sm:items-center">
                  <Image
                    src={certificate.image}
                    alt={`${certificate.issuer.name} — ${certificate.name}`}
                    width={certificate.imageWidth}
                    height={certificate.imageHeight}
                    sizes="180px"
                    className="h-auto w-full border border-line bg-white"
                  />
                  <div>
                    <p className="section-label text-muted">Issued by {certificate.issuer.name}</p>
                    <h4 className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-ink">{certificate.name}</h4>
                    <dl className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
                      <div>
                        <dt className="text-muted">Issued to</dt>
                        <dd className="mt-1 font-medium text-ink">{certificate.credentialSubject.name}</dd>
                      </div>
                      <div>
                        <dt className="text-muted">Completion date</dt>
                        <dd className="mt-1 font-medium text-ink">{certificate.completionDate}</dd>
                      </div>
                    </dl>
                    <p className="mt-5 text-sm leading-6 text-muted">{certificate.description}</p>
                    <a
                      href={certificate.id}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View credential (opens in a new tab): ${certificate.name}`}
                      className="mt-5 inline-flex min-h-11 items-center gap-2 border-b border-ink text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
                    >
                      View credential
                      <ExternalLink size={15} aria-hidden="true" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
