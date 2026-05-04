import { ArrowRight, ChevronDown } from 'lucide-react';
import Link from 'next/link';

export default function Hero() {
  return (
  <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative min-h-[100dvh] flex items-center justify-center bg-slate-950 overflow-hidden bg-grid scroll-mt-24"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-transparent to-slate-950" />
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-1/4 w-72 h-72 sm:w-96 sm:h-96 bg-blue-500/20 rounded-full blur-3xl animate-[spin_20s_linear_infinite]"></div>
        <div className="absolute -top-1/2 right-0 w-72 h-72 sm:w-96 sm:h-96 bg-purple-500/20 rounded-full blur-3xl animate-[spin_25s_linear_infinite_reverse]"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 text-center fade-in-up">
        <div className="mb-6 inline-block" style={{ animationDelay: '0.2s' }}>
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full text-sm font-medium text-blue-400">
            <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></span>
            Welcome to my portfolio
          </span>
        </div>

        <h1
          id="hero-heading"
          className="text-4xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight px-4 sm:px-0 text-glow"
          style={{ animationDelay: '0.4s' }}
        >
          Full-Stack Web Developer
          <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Building Modern Websites
          </span>
        </h1>

        <p
          className="text-lg sm:text-xl text-slate-300 mb-8 max-w-2xl mx-auto px-4 sm:px-0"
          style={{ animationDelay: '0.6s' }}
        >
          I create beautiful, functional, and responsive websites. Certified by the Code Institute.
        </p>

        <div
          className="flex flex-col sm:flex-row gap-4 justify-center mb-12 px-4 sm:px-0"
          style={{ animationDelay: '0.8s' }}
        >
          <Link
            href="#projects"
            className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-300 hover:scale-105 text-base sm:text-lg w-full sm:w-auto"
          >
            View My Work
            <ArrowRight size={20} />
          </Link>
          <Link
            href="#contact"
            className="inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 bg-slate-700 hover:bg-slate-600 text-white font-semibold rounded-lg transition-all duration-300 hover:scale-105 text-base sm:text-lg w-full sm:w-auto"
          >
            Get in Touch
          </Link>
        </div>

        {/* Scroll indicator */}
        <div className="flex justify-center mt-6">
          <Link href="#about" aria-label="Scroll to about section">
            <div className="w-8 h-12 border-2 border-slate-400 rounded-full flex items-center justify-center p-2 group hover:border-white transition-colors">
              <ChevronDown className="w-6 h-6 text-slate-400 animate-bounce group-hover:text-white" />
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
