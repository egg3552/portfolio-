import { ArrowDownRight, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative min-h-[calc(100dvh-4rem)] bg-paper scroll-mt-24"
    >
      <div className="mx-auto flex min-h-[calc(100dvh-4rem)] max-w-7xl flex-col justify-between px-6 pb-10 pt-16 sm:px-8 sm:pt-20 lg:px-12 lg:pb-12">
        <div className="grid flex-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="fade-in-up lg:col-span-8">
            <p className="section-label mb-7 flex items-center gap-3 text-accent">
              <span className="h-px w-9 bg-accent" aria-hidden="true" />
              Bespoke web development
            </p>

            <h1
              id="hero-heading"
              className="max-w-5xl text-[clamp(3.25rem,8vw,7.5rem)] font-semibold leading-[0.92] tracking-[-0.065em] text-ink"
            >
              Bespoke websites
              <span className="block font-normal text-muted">built with founder-level thinking.</span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
              I design, build, test, and deploy completely bespoke websites with tailored SEO — backed by hands-on SaaS founder experience.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#projects"
                className="inline-flex min-h-12 items-center justify-center gap-3 bg-ink px-6 py-3 text-sm font-semibold text-paper-light transition-colors hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                View selected work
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

          <aside className="border-l border-line pl-6 lg:col-span-4 lg:pl-10" aria-label="Founder experience">
            <p className="section-label text-accent">Founder-led development</p>
            <p className="mt-5 text-2xl font-medium leading-snug tracking-[-0.025em] text-ink sm:text-3xl">
              Building modern websites with product experience earned by co-founding SoundsGood from scratch.
            </p>
            <div className="mt-10 border-t border-line pt-5">
              <p className="text-sm leading-relaxed text-muted">
                Product thinking, full-stack engineering, deployment, and iteration — plus 48-hour delivery for agreed brochure-site scopes.
              </p>
            </div>
          </aside>
        </div>

        <Link
          href="#about"
          aria-label="Scroll to the about section"
          className="mt-12 inline-flex w-fit items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          Scroll to explore
          <ArrowDownRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
