import { Clock, Zap, ShieldCheck } from 'lucide-react';

const points = [
  {
    icon: <Zap size={22} aria-hidden="true" />,
    title: 'Fast turnaround',
    description: 'From brief to live site in two days, without cutting corners.',
  },
  {
    icon: <ShieldCheck size={22} aria-hidden="true" />,
    title: 'Quality guaranteed',
    description: 'Clean, responsive, accessible code that meets the same standards as a longer build.',
  },
  {
    icon: <Clock size={22} aria-hidden="true" />,
    title: 'Clear timeline',
    description: 'A 48-hour delivery window from project kickoff, with regular updates throughout.',
  },
];

export default function Delivery() {
  return (
    <section
      id="delivery"
      aria-labelledby="delivery-heading"
      className="relative py-20 px-6 sm:px-8 bg-slate-900 scroll-mt-24 overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[36rem] h-[36rem] bg-blue-500/10 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-2 mb-6 bg-blue-500/10 border border-blue-500/30 rounded-full text-sm font-medium text-blue-400">
            <Clock size={16} aria-hidden="true" />
            48-hour delivery
          </span>
          <h2
            id="delivery-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 text-glow"
          >
            Your project, delivered in{' '}
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              48 hours
            </span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Every project I take on is delivered within 48 hours of kickoff — no drawn-out timelines, no surprises.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {points.map((point, index) => (
            <div
              key={point.title}
              className="bg-slate-950/50 border border-slate-800 rounded-xl p-6 hover:border-blue-500/40 transition-colors"
              style={{ animation: `fadeInUp 0.5s ease-out ${index * 0.1}s forwards`, opacity: 0 }}
            >
              <div className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-blue-500/10 text-blue-400 mb-4">
                {point.icon}
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{point.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{point.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
