import { ArrowUpRight, Mail } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="page-gutter scroll-mt-24 border-y border-line bg-paper-deep py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="section-label text-accent">Contact</p>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-muted">
              Have a project in mind? Send the details and I’ll get back to you promptly.
            </p>
          </div>

          <div className="lg:col-span-8">
            <h2 className="text-4xl font-semibold leading-[1.02] tracking-[-0.05em] text-ink sm:text-5xl lg:text-7xl">
              Let’s build something clear, useful, and made to last.
            </h2>

            <a
              href="mailto:matthewalden2@gmail.com"
              className="group mt-12 flex items-center justify-between gap-5 border-y border-ink py-5 text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <span className="flex min-w-0 items-center gap-4">
                <Mail size={21} className="shrink-0 text-accent" aria-hidden="true" />
                <span className="truncate text-sm font-semibold min-[380px]:text-base sm:text-xl">matthewalden2@gmail.com</span>
              </span>
              <ArrowUpRight className="shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>

            <div className="mt-5 flex items-center gap-3 text-sm text-muted">
              <span className="h-2 w-2 bg-accent" aria-hidden="true" />
              <span><strong className="font-semibold text-ink">Typical response:</strong> Within one business hour</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
