import { ArrowRight, Clock, ShieldCheck, Zap } from 'lucide-react';
import { buildContactHref } from '@/lib/track';
import TrackedLink from './TrackedLink';

const points = [
  {
    icon: <Zap size={19} aria-hidden="true" />,
    title: 'Free concept mockup & written scope',
    description: 'We map one core workflow — such as job dispatch, client onboarding or mobile booking — and preview the key screen before you pay a deposit.',
  },
  {
    icon: <ShieldCheck size={19} aria-hidden="true" />,
    title: 'Test live milestone builds',
    description: 'Use working staging or TestFlight builds with real workflows as your staff or customers would. Feedback shapes each sprint directly.',
  },
  {
    icon: <Clock size={19} aria-hidden="true" />,
    title: 'Production launch & code handover',
    description: 'We verify devices, permissions and store compliance, deploy to production or App Store / Google Play, and transfer 100% of your custom code.',
  },
];

export default function Delivery() {
  return (
    <section
      id="delivery"
      aria-labelledby="delivery-heading"
      className="page-gutter border-y border-line bg-paper-deep py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="section-label flex items-center gap-2 text-accent">
              <Clock size={14} aria-hidden="true" />
              How we deliver
            </p>
          </div>
          <div className="lg:col-span-8">
            <h2
              id="delivery-heading"
              className="max-w-4xl text-4xl font-semibold leading-[1.04] tracking-[-0.045em] text-ink sm:text-5xl lg:text-6xl"
            >
              From workflow bottleneck to production software.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
              You work directly with the engineer building your product at every step. Before coding begins, you see a concept mockup and agree fixed deliverables in writing.
            </p>
          </div>
        </div>

        <div className="mt-14 grid border-t border-ink/30 sm:mt-16 lg:grid-cols-3">
          {points.map((point, index) => (
            <article
              key={point.title}
              className="border-b border-ink/20 py-8 lg:border-b-0 lg:border-r lg:px-7 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0"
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

        <div className="mt-10 flex flex-col justify-between gap-5 border-t border-ink/30 pt-8 sm:flex-row sm:items-center">
          <div>
            <p className="text-base font-semibold text-ink">
              Want to see your workflow as a visual mockup first?
            </p>
            <p className="mt-1 text-sm text-muted">
              Send a 2-minute brief and receive a tailored concept preview + fixed-price scope with zero obligation.
            </p>
          </div>
          <TrackedLink
            href={buildContactHref({ intent: 'mockup' })}
            eventProps={{ location: 'delivery_cta', label: 'Request a free mockup', intent: 'mockup' }}
            className="inline-flex min-h-12 w-fit shrink-0 items-center gap-2 bg-ink px-6 text-sm font-semibold text-paper-light transition-colors hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
          >
            Request a free mockup
            <ArrowRight size={16} aria-hidden="true" />
          </TrackedLink>
        </div>
      </div>
    </section>
  );
}
