import { Code2, Globe, Smartphone, Terminal } from 'lucide-react';

const signals = [
  {
    icon: <Smartphone size={18} aria-hidden="true" />,
    title: '2 live App Store apps',
    detail: 'Frostoji & SoundsGood Travel published on iOS and iPadOS.',
  },
  {
    icon: <Globe size={18} aria-hidden="true" />,
    title: 'Live subscription SaaS',
    detail: 'Co-founder & full-stack engineer of SoundsGood.',
  },
  {
    icon: <Terminal size={18} aria-hidden="true" />,
    title: 'Open-source StoreVet CLI',
    detail: 'MIT App Store & Google Play preflight scanner on GitHub.',
  },
  {
    icon: <Code2 size={18} aria-hidden="true" />,
    title: '100% code ownership',
    detail: 'Direct founder delivery for UK, US, Canada & Australia teams.',
  },
];

export default function TrustSignals() {
  return (
    <aside aria-label="Verifiable studio proof" className="page-gutter border-y border-ink bg-ink py-7 text-paper sm:py-8">
      <div className="mx-auto grid max-w-7xl sm:grid-cols-2 lg:grid-cols-4">
        {signals.map((signal) => (
          <div
            key={signal.title}
            className="border-b border-paper/20 py-5 last:border-b-0 sm:px-6 sm:odd:border-r lg:border-b-0 lg:border-r lg:px-7 lg:py-2 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0"
          >
            <div className="text-accent-light">{signal.icon}</div>
            <p className="mt-3 text-sm font-semibold text-paper-light">{signal.title}</p>
            <p className="mt-1.5 text-xs leading-5 text-paper/70">{signal.detail}</p>
          </div>
        ))}
      </div>
    </aside>
  );
}
