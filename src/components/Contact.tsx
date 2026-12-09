'use client';

import { ArrowUpRight, Calendar, Check, Copy, Mail } from 'lucide-react';
import { useState } from 'react';
import { BOOKING_URL, SITE_EMAIL } from '@/lib/site';
import { trackEvent } from '@/lib/track';
import EnquiryForm from './EnquiryForm';

const enquiryHref =
  `mailto:${SITE_EMAIL}?subject=Free%20mockup%20%2F%20project%20enquiry%20%E2%80%94%20M.A.%20Studio&body=Target%20platforms%20(internal%20web%20app,%20iOS,%20Android)%3A%0A%0AWorkflow%20or%20app%20goal%3A%0A%0AIdeal%20launch%20window%3A%0A`;

const guarantees = [
  'Direct founder reply within 1 business day',
  'Free concept mockup & written fixed-price scope',
  'Mutual NDA signed on request before sharing internal data',
  'Serving established SMBs across the UK, US, Canada & Australia',
];

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_EMAIL);
      setCopiedEmail(true);
      trackEvent('email_copy', { location: 'contact_secondary' });
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section id="contact" className="page-gutter border-y border-line bg-paper-deep py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="section-label text-accent">Start with zero risk</p>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-muted">
              Tell me what your team or customers need to do. You speak directly with Matthew Alden — never an account manager or sales script.
            </p>

            <ul className="mt-8 space-y-3 border-t border-line pt-6">
              {guarantees.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-ink">
                  <Check size={16} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {BOOKING_URL && (
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('booking_call_click', { location: 'contact_sidebar' })}
                className="mt-7 inline-flex min-h-12 items-center gap-2 border border-ink bg-paper-light px-5 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-paper-light"
              >
                <Calendar size={16} aria-hidden="true" />
                Book a 15-min intro call
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
          </div>

          <div className="lg:col-span-8">
            <h2 className="text-4xl font-semibold leading-[1.03] tracking-[-0.05em] text-ink sm:text-5xl lg:text-6xl">
              Request a free concept mockup or fixed-price scope.
            </h2>

            <EnquiryForm />

            <div className="mt-8 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
                <span>Prefer direct email?</span>
                <a
                  href={enquiryHref}
                  onClick={() => trackEvent('direct_email_click', { location: 'contact_secondary' })}
                  className="group inline-flex min-h-11 min-w-0 items-center gap-2 font-semibold text-ink underline underline-offset-4 transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  <Mail size={16} className="shrink-0 text-accent" aria-hidden="true" />
                  <span className="break-all">{SITE_EMAIL}</span>
                  <ArrowUpRight size={15} className="shrink-0" aria-hidden="true" />
                </a>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-11 w-fit shrink-0 items-center gap-2 border border-line bg-paper-light px-4 text-xs font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper-light"
              >
                {copiedEmail ? <Check size={14} className="text-accent" aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                {copiedEmail ? 'Email copied' : 'Copy email'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
