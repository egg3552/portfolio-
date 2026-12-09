import Link from 'next/link';
import { guides } from '@/data/guides';
import { services } from '@/data/services';
import { SITE_EMAIL } from '@/lib/site';
import BrandMark from './BrandMark';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="page-gutter bg-ink pb-[calc(3rem+env(safe-area-inset-bottom))] pt-12 text-paper sm:pt-14">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-x-6 gap-y-12 border-b border-paper/20 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-3">
            <div className="text-2xl font-semibold tracking-[-0.03em] text-paper-light">
              <BrandMark inverse />
            </div>
            <p className="mt-4 max-w-md text-sm leading-6 text-paper/60">
              Custom web, iOS and Android apps for clients across the UK. Designed and built directly by Matthew Alden.
            </p>
          </div>

          <div className="lg:col-span-3">
            <h3 className="section-label text-paper/60">Services</h3>
            <ul className="mt-3 text-sm text-paper/70">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}/`} className="inline-flex min-h-11 items-center transition-colors hover:text-white">
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="section-label text-paper/60">Explore</h3>
            <ul className="mt-3 text-sm text-paper/70">
              <li><Link href="/services/" className="inline-flex min-h-11 items-center transition-colors hover:text-white">All services</Link></li>
              <li><Link href="/solutions/" className="inline-flex min-h-11 items-center transition-colors hover:text-white">UK solutions</Link></li>
              <li><Link href="/work/" className="inline-flex min-h-11 items-center transition-colors hover:text-white">Case studies</Link></li>
              <li><Link href="/tools/" className="inline-flex min-h-11 items-center transition-colors hover:text-white">Free UK tools</Link></li>
              <li><Link href="/guides/" className="inline-flex min-h-11 items-center transition-colors hover:text-white">UK buyer guides</Link></li>
              <li><Link href="/#pricing" className="inline-flex min-h-11 items-center transition-colors hover:text-white">Pricing</Link></li>
              <li><Link href="/#about" className="inline-flex min-h-11 items-center transition-colors hover:text-white">About</Link></li>
              <li><Link href="/#contact" className="inline-flex min-h-11 items-center transition-colors hover:text-white">Contact</Link></li>
            </ul>
          </div>

          <div className="min-w-0 lg:col-span-4">
            <h3 className="section-label text-paper/60">Free tools &amp; guides</h3>
            <ul className="mt-3 text-sm text-paper/70">
              <li>
                <Link href="/tools/app-cost-calculator/" className="inline-flex min-h-11 items-center leading-snug transition-colors hover:text-white">
                  UK App &amp; Web App Cost Calculator
                </Link>
              </li>
              <li>
                <Link href="/tools/app-launch-checklist/" className="inline-flex min-h-11 items-center leading-snug transition-colors hover:text-white">
                  App Store &amp; Google Play Launch Tracker
                </Link>
              </li>
              <li>
                <Link href="/tools/software-roi-calculator/" className="inline-flex min-h-11 items-center leading-snug transition-colors hover:text-white">
                  Spreadsheet vs. Software ROI Calculator
                </Link>
              </li>
              <li>
                <Link href="/tools/saas-vs-custom-calculator/" className="inline-flex min-h-11 items-center leading-snug transition-colors hover:text-white">
                  SaaS Per-Seat vs. Custom Calculator
                </Link>
              </li>
              <li>
                <Link href="/tools/app-store-rejection-checker/" className="inline-flex min-h-11 items-center leading-snug transition-colors hover:text-white">
                  App Store Rejection Risk Checker
                </Link>
              </li>
              <li>
                <Link href="/tools/mvp-timeline-estimator/" className="inline-flex min-h-11 items-center leading-snug transition-colors hover:text-white">
                  MVP Scope &amp; Timeline Estimator
                </Link>
              </li>
              <li>
                <Link href="/work/storevet/" className="inline-flex min-h-11 items-center leading-snug transition-colors hover:text-white">
                  StoreVet Submission Audit CLI
                </Link>
              </li>
              {guides.slice(-2).map((guide) => (
                <li key={guide.slug}>
                  <Link href={`/guides/${guide.slug}/`} className="inline-flex min-h-11 items-center leading-snug transition-colors hover:text-white">
                    {guide.title}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="section-label mt-6 text-paper/60">Contact</h3>
            <a
              href={`mailto:${SITE_EMAIL}`}
              className="mt-2 inline-flex min-h-11 max-w-full items-center break-all border-b border-paper/40 text-sm text-paper/70 transition-colors hover:border-white hover:text-white"
            >
              {SITE_EMAIL}
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-2 pt-7 text-xs text-paper/60 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {currentYear} M.A. Studio (United Kingdom). All rights reserved.</p>
          <p>Web Apps · iOS · Android · Bespoke Websites · United Kingdom</p>
        </div>
      </div>
    </footer>
  );
}
