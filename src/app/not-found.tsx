import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Page not found',
  description:
    'The page you requested could not be found on M.A. Studio. Explore custom web, iOS and Android development services, case studies or guides.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <div className="min-h-[100dvh] bg-paper text-ink">
      <Navigation />
      <main id="main" tabIndex={-1} className="page-gutter py-20 outline-none sm:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="section-label text-accent">404 · Page not found</p>
          <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-tight tracking-[-0.045em] sm:text-6xl">
            Let’s get you back on track.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
            This page may have moved, or the address may be incorrect. Explore the studio’s services, case studies or buyer guides, or return to the homepage.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/"
              className="inline-flex min-h-12 items-center gap-3 bg-ink px-6 py-3 text-sm font-semibold text-paper-light transition-colors hover:bg-accent"
            >
              Back to home <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link
              href="/services/"
              className="inline-flex min-h-12 items-center border border-ink px-6 py-3 text-sm font-semibold transition-colors hover:bg-paper-light"
            >
              Explore services
            </Link>
            <Link
              href="/solutions/"
              className="inline-flex min-h-12 items-center border border-line px-6 py-3 text-sm font-semibold transition-colors hover:border-ink hover:bg-paper-light"
            >
              UK solutions
            </Link>
            <Link
              href="/work/"
              className="inline-flex min-h-12 items-center border border-line px-6 py-3 text-sm font-semibold transition-colors hover:border-ink hover:bg-paper-light"
            >
              View work
            </Link>
            <Link
              href="/tools/"
              className="inline-flex min-h-12 items-center border border-line px-6 py-3 text-sm font-semibold transition-colors hover:border-ink hover:bg-paper-light"
            >
              Free tools
            </Link>
            <Link
              href="/guides/"
              className="inline-flex min-h-12 items-center border border-line px-6 py-3 text-sm font-semibold transition-colors hover:border-ink hover:bg-paper-light"
            >
              Read guides
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
