'use client';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 border-t border-slate-800 py-12 px-6 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mb-8">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-1">
            <h3 className="text-lg sm:text-xl font-bold text-white mb-4">Portfolio</h3>
            <p className="text-sm text-slate-400">[Your portfolio description]</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm sm:text-base">Quick Links</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <a href="#projects" className="hover:text-white transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm sm:text-base">Services</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Full-Stack Development
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Custom Website Creation
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Frontend & Backend Services
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm sm:text-base">Contact</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <a href="mailto:your-email@example.com" className="hover:text-white transition-colors">
                  your-email@example.com
                </a>
              </li>
              <li>
                <a href="tel:+1234567890" className="hover:text-white transition-colors">
                  [Your phone number]
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <p className="text-slate-400 text-xs sm:text-sm">
              &copy; {currentYear} All rights reserved.
            </p>
            <div className="flex gap-6 text-xs sm:text-sm text-slate-400 flex-wrap justify-center sm:justify-end">
              <a href="#" className="hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
