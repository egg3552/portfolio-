import { ArrowRight, Clock, ShieldCheck, Zap } from 'lucide-react';
import { buildContactHref } from '@/lib/track';
import TrackedLink from './TrackedLink';

const points = [
  {
    icon: <Zap size={18} aria-hidden="true" />,
    title: 'Free concept mockup & fixed scope',
    description: 'Preview your core workflow screen and agree deliverables in writing before any deposit.',
  },
  {
    icon: <ShieldCheck size={18} aria-hidden="true" />,
    title: 'Test live milestone builds',
    description: 'Try working staging or TestFlight builds directly with the engineer building your product.',
  },
  {
    icon: <Clock size={18} aria-hidden="true" />,
    title: 'Launch & 100% code handover',
    description: 'Production deployment or App Store / Play submission, then complete custom-code ownership.',
  },
];

export default function Delivery() {
  return (
    <section
      id="delivery"
      aria-labelledby="delivery-heading"
      className="page-gutter border-y border-line bg-paper-deep py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="section-label flex items-center gap-2 text-accent">
              <Clock size={14} aria-hidden="true" />
              How we deliver
            </p>
          </div>
          <div className="lg:col-span-8">
            <h2
              id="delivery-heading"
              className="max-w-3xl text-3xl font-semibold leading-[1.06] tracking-[-0.045em] text-ink sm:text-5xl"
            >
              From workflow bottleneck to production software.
            </h2>
          </div>
        </div>

        <div className="mt-10 grid border-t border-ink/30 lg:grid-cols-3">
          {points.map((point, index) => (
            <article
              key={point.title}
              className="border-b border-ink/20 py-6 lg:border-b-0 lg:border-r lg:px-7 lg:py-7 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0"
            >
              <div className="flex items-center justify-between text-accent">
                {point.icon}
                <span className="font-mono text-xs text-muted">0{index + 1}</span>
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-[-0.02em] text-ink">{point.title}</h3>
              <p className="mt-2 max-w-sm text-sm leading-6 text-muted">{point.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 border-t border-ink/30 pt-6 sm:flex-row sm:items-center">
          <p className="text-sm font-medium text-ink">
            See your workflow as a visual mockup first — zero obligation, NDA available.
          </p>
          <TrackedLink
            href={buildContactHref({ intent: 'mockup' })}
            eventProps={{ location: 'delivery_cta', label: 'Request a free mockup', intent: 'mockup' }}
            className="inline-flex min-h-11 w-fit shrink-0 items-center gap-2 bg-ink px-5 text-sm font-semibold text-paper-light transition-colors hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
          >
            Request a free mockup
            <ArrowRight size={15} aria-hidden="true" />
          </TrackedLink>
        </div>
      </div>
    </section>
  );
}
