import { Mail } from 'lucide-react';

export default function Contact() {
  return (
  <section id="contact" className="py-20 px-6 sm:px-8 bg-slate-900 scroll-mt-24">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12 px-4 sm:px-0">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">Get in Touch</h2>
          <p className="text-base sm:text-lg text-slate-300">[Add your contact section description]</p>
        </div>

        <div className="space-y-6 md:space-y-8">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-white mb-6 text-center">Contact Information</h3>
            <a
              href="mailto:matthewalden2@gmail.com"
              className="flex items-center gap-4 p-4 bg-slate-800/50 border border-slate-700 rounded-lg hover:border-blue-500/50 transition-colors"
            >
              <Mail size={24} className="text-blue-400 flex-shrink-0" />
              <div>
                <p className="text-xs sm:text-sm text-slate-400">Email</p>
                <p className="text-sm sm:text-base text-white font-medium">matthewalden2@gmail.com</p>
              </div>
            </a>
          </div>

          {/* Response Time */}
          <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
            <p className="text-blue-300 text-sm sm:text-base text-center">
              <span className="font-semibold">Response Time:</span> [Add your response time]
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
