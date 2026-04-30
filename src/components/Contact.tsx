'use client';

import { Briefcase, Link as LinkIcon, Mail, MessageCircleMore, Send } from 'lucide-react';
import { FormEvent, useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // In a real application, you would send this to a backend
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
  <section id="contact" className="py-20 px-6 sm:px-8 bg-slate-900 scroll-mt-24">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 px-4 sm:px-0">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">Get in Touch</h2>
          <p className="text-base sm:text-lg text-slate-300">[Add your contact section description]</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {/* Contact Info */}
          <div className="space-y-6 md:space-y-8">
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-6">Contact Information</h3>
              <div className="space-y-4">
                <a
                  href="mailto:contact@yourdomain.com"
                  className="flex items-center gap-4 p-4 bg-slate-800/50 border border-slate-700 rounded-lg hover:border-blue-500/50 transition-colors"
                >
                  <Mail size={24} className="text-blue-400 flex-shrink-0" />
                  <div>
                    <p className="text-xs sm:text-sm text-slate-400">Email</p>
                    <p className="text-sm sm:text-base text-white font-medium">contact@yourdomain.com</p>
                  </div>
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-lg sm:text-lg font-bold text-white mb-4">Follow Me</h3>
              <div className="flex gap-4 flex-wrap">
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 flex items-center justify-center bg-slate-800 border border-slate-700 rounded-lg hover:bg-blue-600 hover:border-blue-500 transition-colors"
                  aria-label="GitHub"
                  title="GitHub"
                >
                  <LinkIcon className="text-white" size={20} />
                </a>
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 flex items-center justify-center bg-slate-800 border border-slate-700 rounded-lg hover:bg-blue-600 hover:border-blue-500 transition-colors"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <Briefcase className="text-white" size={20} />
                </a>
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 flex items-center justify-center bg-slate-800 border border-slate-700 rounded-lg hover:bg-blue-600 hover:border-blue-500 transition-colors"
                  aria-label="X (formerly Twitter)"
                  title="X (formerly Twitter)"
                >
                  <MessageCircleMore className="text-white" size={20} />
                </a>
              </div>
            </div>

            {/* Response Time */}
            <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
              <p className="text-blue-300 text-sm sm:text-base">
                <span className="font-semibold">Response Time:</span> [Add your response time]
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-white mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-colors text-base"
                placeholder="Your name"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-white mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-colors text-base"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-white mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-colors resize-none text-base"
                placeholder="Tell me about your project..."
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors text-base"
            >
              <Send size={20} />
              Send Message
            </button>

            {submitted && (
              <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                <p className="text-green-300 text-sm">Message sent! I'll get back to you soon.</p>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
