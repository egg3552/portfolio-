'use client';

import { ArrowUpRight, Calendar, Check, Copy, Mail } from 'lucide-react';
import { useState } from 'react';
import { BOOKING_URL, SITE_EMAIL } from '@/lib/site';
import { trackEvent } from '@/lib/track';
import EnquiryForm from './EnquiryForm';

const enquiryHref =
  `mailto:${SITE_EMAIL}?subject=Project%20enquiry%20%E2%80%94%20M.A.%20Studio&body=Target%20platforms%20(web,%20iOS,%20Android)%3A%0A%0ABudget%20range%3A%0A%0AIdeal%20launch%20date%3A%0A%0AWho%20will%20use%20the%20app%20and%20what%20should%20they%20be%20able%20to%20do%3A%0A`;

const briefPrompts = [
  { label: 'Platforms', value: 'Web, iOS, Android or a bespoke website' },
  { label: 'Investment', value: 'The working GBP budget range' },
  { label: 'Timeline', value: 'The ideal UK launch date' },
];

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_EMAIL);
      setCopiedEmail(true);
      trackEvent('email_copy');
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section id="contact" className="page-gutter border-y border-line bg-paper-deep py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="section-label text-accent">Contact M.A. Studio UK</p>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-muted">
              Have a project in mind? Use the brief form or email directly — you speak straight with Matthew Alden from first reply to launch.
            </p>

            {BOOKING_URL && (
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('booking_call_click')}
                className="mt-6 inline-flex min-h-12 items-center gap-2 border border-ink bg-paper-light px-5 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-paper-light"
              >
                <Calendar size={16} aria-hidden="true" />
                Book a 15-min intro call
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
          </div>

          <div className="lg:col-span-8">
            <h2 className="text-4xl font-semibold leading-[1.02] tracking-[-0.05em] text-ink sm:text-5xl lg:text-7xl">
              What should your app or website help people do?
            </h2>

            <div className="mt-10 flex flex-col gap-3 border-y border-ink py-5 sm:flex-row sm:items-center sm:justify-between">
              <a
                href={enquiryHref}
                className="group flex min-w-0 items-center gap-4 text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                <Mail size={21} className="shrink-0 text-accent" aria-hidden="true" />
                <span className="break-all text-sm font-semibold min-[380px]:text-base sm:text-xl">
                  {SITE_EMAIL}
                </span>
                <ArrowUpRight
                  size={18}
                  className="shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-11 w-fit shrink-0 items-center gap-2 border border-ink bg-paper-light px-4 text-xs font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:bg-ink hover:text-paper-light"
              >
                {copiedEmail ? <Check size={14} className="text-accent" aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                {copiedEmail ? 'Email copied' : 'Copy email'}
              </button>
            </div>

            <div className="mt-5 flex items-center gap-3 text-sm text-muted">
              <span className="h-2 w-2 bg-accent" aria-hidden="true" />
              <span>
                <strong className="font-semibold text-ink">Typical response:</strong> Within one UK business hour
              </span>
            </div>

            <EnquiryForm />

            <div className="mt-10 border-t border-line pt-6">
              <p className="section-label text-muted">Useful details for a first reply</p>
              <dl className="mt-5 grid border-t border-line sm:grid-cols-3">
                {briefPrompts.map((prompt) => (
                  <div
                    key={prompt.label}
                    className="border-b border-line py-5 sm:border-r sm:px-5 sm:first:pl-0 sm:last:border-r-0 sm:last:pr-0"
                  >
                    <dt className="text-sm font-semibold text-ink">{prompt.label}</dt>
                    <dd className="mt-2 text-sm leading-6 text-muted">{prompt.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
