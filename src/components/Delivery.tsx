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
      className="scroll-mt-24 border-y border-line bg-paper-deep px-6 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="section-label flex items-center gap-2 text-accent">
              <Clock size={14} aria-hidden="true" />
              48-hour brochure-site delivery
            </p>
          </div>
          <div className="lg:col-span-8">
            <h2
              id="delivery-heading"
              className="max-w-4xl text-4xl font-semibold leading-[1.04] tracking-[-0.045em] text-ink sm:text-5xl lg:text-6xl"
            >
              Focused brochure sites, delivered in as little as 48 hours.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
              The 48-hour window applies to agreed brochure-site scopes once the brief, content, assets, and kickoff approval are complete. Larger or dynamic builds receive a clear quoted timeline.
            </p>
          </div>
        </div>

        <div className="mt-20 grid border-t border-ink/30 md:grid-cols-3">
          {points.map((point, index) => (
            <article
              key={point.title}
              className="border-b border-ink/20 py-8 md:border-b-0 md:border-r md:px-7 md:last:border-r-0 md:first:pl-0 md:last:pr-0"
            >
              <div className="flex items-center justify-between text-accent">
                {point.icon}
                <span className="font-mono text-xs text-muted">0{index + 1}</span>
              </div>
              <h3 className="mt-8 text-xl font-semibold tracking-[-0.02em] text-ink">{point.title}</h3>
              <p className="mt-3 max-w-sm text-sm leading-6 text-muted">{point.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
