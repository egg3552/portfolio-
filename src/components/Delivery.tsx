import { Clock, ShieldCheck, Zap } from 'lucide-react';

const points = [
  {
    icon: <Zap size={19} aria-hidden="true" />,
    title: 'Fast turnaround',
    description: 'Agreed brochure-site scopes can move from approved brief and content to launch in as little as two days.',
  },
  {
    icon: <ShieldCheck size={19} aria-hidden="true" />,
    title: 'Production standards',
    description: 'Clean, responsive, accessible code that meets the same standards as a longer build.',
  },
  {
    icon: <Clock size={19} aria-hidden="true" />,
    title: 'Clear timeline',
    description: 'The delivery window begins after the brief, content, assets, scope, and kickoff approval are complete.',
  },
];

export default function Delivery() {
  return (
    <section
      id="delivery"
      aria-labelledby="delivery-heading"
      className="page-gutter scroll-mt-24 border-y border-line bg-paper-deep py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="section-label flex items-center gap-2 text-accent">
              <Clock size={14} aria-hidden="true" />
              48-hour brochure website delivery
            </p>
          </div>
          <div className="lg:col-span-8">
            <h2
              id="delivery-heading"
              className="max-w-4xl text-4xl font-semibold leading-[1.04] tracking-[-0.045em] text-ink sm:text-5xl lg:text-6xl"
            >
              Focused brochure websites can launch in as little as 48 hours.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
              This fast-track window applies only to agreed brochure website scopes once the brief, content, assets, and kickoff approval are complete. Full web apps receive a clear timeline based on product scope.
            </p>
          </div>
        </div>

        <div className="mt-14 grid border-t border-ink/30 sm:mt-20 lg:grid-cols-3">
          {points.map((point, index) => (
            <article
              key={point.title}
              className="border-b border-ink/20 py-8 lg:border-b-0 lg:border-r lg:px-7 lg:last:border-r-0 lg:first:pl-0 lg:last:pr-0"
            >
              <div className="flex items-center justify-between text-accent">
                {point.icon}
                <span className="font-mono text-xs text-muted">0{index + 1}</span>
              </div>
              <h3 className="mt-6 text-xl font-semibold tracking-[-0.02em] text-ink lg:mt-8">{point.title}</h3>
              <p className="mt-3 max-w-sm text-sm leading-6 text-muted">{point.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
