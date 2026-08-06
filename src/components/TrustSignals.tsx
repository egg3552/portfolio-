import { Award, Code2, Rocket, UserRound } from 'lucide-react';

const signals = [
  {
    icon: <Rocket size={18} aria-hidden="true" />,
    title: 'Working products live',
    detail: 'Deployed work you can inspect directly.',
  },
  {
    icon: <Award size={18} aria-hidden="true" />,
    title: 'Code Institute certified',
    detail: 'Verified full-stack development qualification.',
  },
  {
    icon: <UserRound size={18} aria-hidden="true" />,
    title: 'Founder-led delivery',
    detail: 'Direct contact with the person building the work.',
  },
  {
    icon: <Code2 size={18} aria-hidden="true" />,
    title: 'Ownership, without lock-in',
    detail: 'Custom code transfers after final payment.',
  },
];

export default function TrustSignals() {
  return (
    <aside aria-label="Delivery credentials" className="page-gutter border-y border-ink bg-ink py-8 text-paper sm:py-10">
      <div className="mx-auto grid max-w-7xl sm:grid-cols-2 lg:grid-cols-4">
        {signals.map((signal) => (
          <div
            key={signal.title}
            className="border-b border-paper/20 py-6 sm:px-6 sm:odd:border-r lg:border-b-0 lg:border-r lg:px-7 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0"
          >
            <div className="text-accent-light">{signal.icon}</div>
            <p className="mt-4 text-sm font-semibold text-paper-light">{signal.title}</p>
            <p className="mt-2 text-xs leading-5 text-paper/60">{signal.detail}</p>
          </div>
        ))}
      </div>
    </aside>
  );
}
