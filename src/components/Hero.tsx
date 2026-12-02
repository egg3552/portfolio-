import { ArrowDownRight, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="hero-viewport page-gutter relative bg-paper"
    >
      <div className="hero-viewport mx-auto flex w-full max-w-7xl flex-col justify-between pb-8 pt-12 sm:pb-10 sm:pt-16 lg:pb-12 lg:pt-20">
        <div className="grid flex-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <p className="section-label mb-7 flex items-center gap-3 text-accent">
              <span className="h-px w-6 shrink-0 bg-accent sm:w-9" aria-hidden="true" />
              <span className="min-w-0">M.A. Studio · UK web &amp; mobile app development</span>
            </p>

            <h1
              id="hero-heading"
              className="max-w-5xl text-[clamp(2.5rem,6.5vw,6.5rem)] font-semibold leading-[1.02] tracking-[-0.055em] text-ink"
            >
              Web apps.{' '}
              <span className="block font-normal text-muted">iOS apps. </span>
              <span className="block font-normal text-accent">Android apps.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:mt-8 sm:text-xl">
              I design and build custom apps for UK founders and businesses. Whether your customers need to book on their phones or your team needs one place to manage the work, I build both sides of the product.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row">
              <Link
                href="#pricing"
                className="inline-flex min-h-12 items-center justify-center gap-3 bg-ink px-6 py-3 text-sm font-semibold text-paper-light transition-colors hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                See packages &amp; pricing
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link
                href="#contact"
                className="inline-flex min-h-12 items-center justify-center border border-ink px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-paper-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                Start a project
              </Link>
            </div>
          </div>

          <aside className="border-t border-line pt-7 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0" aria-label="M.A. Studio approach">
            <p className="section-label text-accent">One studio, full-stack delivery</p>
            <p className="mt-5 text-2xl font-medium leading-snug tracking-[-0.025em] text-ink sm:text-3xl">
              As co-founder of SoundsGood, I built tools for travellers to discover places, save favourites and plan trips together.
            </p>
            <div className="mt-10 border-t border-line pt-5">
              <p className="text-sm leading-relaxed text-muted">
                You work directly with Matthew Alden on the screens your customers use and the software that runs behind them.
              </p>
            </div>
          </aside>
        </div>

        <Link
          href="#services"
          aria-label="Scroll to explore services"
          className="mt-10 inline-flex min-h-11 w-fit items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:mt-12"
        >
          Scroll to explore
          <ArrowDownRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
