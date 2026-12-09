'use client';

import { ArrowUpRight, Check, Copy, Send, ShieldCheck } from 'lucide-react';
import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { FORM_ENDPOINT, SITE_EMAIL } from '@/lib/site';
import {
  parseEnquiryPrefillFromSearch,
  trackEvent,
  type EnquiryIntent,
  type EnquiryPrefill,
} from '@/lib/track';

const projectTypes = [
  'Internal web portal / operations tool',
  'Custom iOS or Android mobile app',
  'Web + mobile app suite',
  'SaaS product / customer platform',
  'Not sure yet — advise me',
];

const budgetRanges = [
  '£2,500 – £5,000 (~$3k – $6.5k)',
  '£5,000 – £10,000 (~$6.5k – $13k)',
  '£10,000+ ($13k+)',
  'Not sure yet — advise me',
];

function matchOption(options: string[], incoming?: string): string | null {
  if (!incoming) return null;
  const normalized = incoming.trim().toLowerCase();
  const exact = options.find((opt) => opt.toLowerCase() === normalized);
  if (exact) return exact;
  const partial = options.find((opt) => opt.toLowerCase().includes(normalized) || normalized.includes(opt.toLowerCase().split(' ')[0]));
  return partial ?? null;
}

export default function EnquiryForm() {
  const [intent, setIntent] = useState<EnquiryIntent>('mockup');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState(projectTypes[0]);
  const [budget, setBudget] = useState(budgetRanges[3]);
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'ready' | 'error'>('idle');
  const [copiedBrief, setCopiedBrief] = useState(false);

  useEffect(() => {
    const applyPrefill = (prefill: EnquiryPrefill) => {
      if (prefill.intent === 'mockup' || prefill.intent === 'scope') {
        setIntent(prefill.intent);
      }
      const matchedPkg = matchOption(projectTypes, prefill.pkg);
      if (matchedPkg) setProjectType(matchedPkg);
      const matchedBudget = matchOption(budgetRanges, prefill.budget);
      if (matchedBudget) setBudget(matchedBudget);
      if (prefill.notes) {
        setMessage((prev) => (prev.trim().length > 0 ? prev : prefill.notes ?? ''));
      }
    };

    const handleCustomPrefill = (event: Event) => {
      const customEvent = event as CustomEvent<EnquiryPrefill>;
      if (customEvent.detail) {
        applyPrefill(customEvent.detail);
      }
    };

    window.addEventListener('ma_prefill_enquiry', handleCustomPrefill);

    if (window.location.search) {
      const initial = parseEnquiryPrefillFromSearch(window.location.search);
      if (initial.intent || initial.pkg || initial.budget || initial.notes) {
        window.dispatchEvent(new CustomEvent<EnquiryPrefill>('ma_prefill_enquiry', { detail: initial }));
      }
    }

    return () => {
      window.removeEventListener('ma_prefill_enquiry', handleCustomPrefill);
    };
  }, []);

  const intentLabel = intent === 'mockup' ? 'Free concept mockup' : 'Fixed-price written scope';
  const formattedSubject = `${intentLabel} — ${projectType} (${name.trim() || 'M.A. Studio'})`;

  const formattedBody = useMemo(
    () =>
      [
        `Request type: ${intentLabel}`,
        `Name: ${name.trim() || '(not provided)'}`,
        `Work email: ${email.trim() || '(not provided)'}`,
        `Software type: ${projectType}`,
        `Indicative budget: ${budget}`,
        '',
        'Workflow / app goal:',
        message.trim() || '(describe the main workflow, user roles or mobile task)',
      ].join('\n'),
    [budget, email, intentLabel, message, name, projectType],
  );

  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    SITE_EMAIL,
  )}&su=${encodeURIComponent(formattedSubject)}&body=${encodeURIComponent(formattedBody)}`;

  const outlookHref = `https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(
    SITE_EMAIL,
  )}&subject=${encodeURIComponent(formattedSubject)}&body=${encodeURIComponent(formattedBody)}`;

  const mailtoHref = `mailto:${SITE_EMAIL}?subject=${encodeURIComponent(
    formattedSubject,
  )}&body=${encodeURIComponent(formattedBody)}`;

  const handleIntentChange = (nextIntent: EnquiryIntent) => {
    setIntent(nextIntent);
    trackEvent('form_intent_change', { intent: nextIntent });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (honeypot) return;

    trackEvent('enquiry_form_submit', {
      intent,
      projectType,
      budget,
      deliveryMode: FORM_ENDPOINT ? 'endpoint' : 'webmail_handoff',
    });

    if (!FORM_ENDPOINT) {
      setStatus('ready');
      return;
    }

    setStatus('submitting');
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          requestType: intentLabel,
          name: name.trim(),
          email: email.trim(),
          projectType,
          budget,
          message: message.trim(),
          _subject: formattedSubject,
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(`To: ${SITE_EMAIL}\nSubject: ${formattedSubject}\n\n${formattedBody}`);
      setCopiedBrief(true);
      trackEvent('brief_copy', { intent, projectType });
      window.setTimeout(() => setCopiedBrief(false), 2500);
    } catch {
      setCopiedBrief(false);
    }
  };

  if (status === 'sent') {
    return (
      <div
        role="status"
        className="mt-8 border border-ink bg-paper-light p-6 sm:p-8"
      >
        <p className="section-label text-accent">Request received</p>
        <h3 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-ink">
          Thanks, {name.trim() || 'your brief is on its way'}.
        </h3>
        <p className="mt-3 max-w-xl text-sm leading-6 text-muted">
          Matthew will reply within one business day with {intent === 'mockup' ? 'next steps for your free concept mockup and rough scope' : 'follow-up questions and a written scope outline'}.
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus('idle');
            setMessage('');
          }}
          className="mt-6 inline-flex min-h-11 items-center border-b border-ink text-sm font-semibold text-ink hover:border-accent hover:text-accent"
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-8 border border-ink bg-paper-light p-6 sm:p-8"
      aria-label="Free mockup and project enquiry form"
    >
      <div role="group" aria-label="Request type" className="grid gap-2 sm:grid-cols-2">
        <button
          type="button"
          aria-pressed={intent === 'mockup'}
          onClick={() => handleIntentChange('mockup')}
          className={`flex min-h-12 flex-col justify-center border px-4 py-2.5 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
            intent === 'mockup'
              ? 'border-ink bg-ink text-paper-light'
              : 'border-line bg-paper text-ink hover:border-ink'
          }`}
        >
          <span className="text-sm font-semibold">Request a free mockup</span>
          <span className={`mt-0.5 text-xs ${intent === 'mockup' ? 'text-paper/75' : 'text-muted'}`}>
            Key screen concept + fixed-price scope
          </span>
        </button>

        <button
          type="button"
          aria-pressed={intent === 'scope'}
          onClick={() => handleIntentChange('scope')}
          className={`flex min-h-12 flex-col justify-center border px-4 py-2.5 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
            intent === 'scope'
              ? 'border-ink bg-ink text-paper-light'
              : 'border-line bg-paper text-ink hover:border-ink'
          }`}
        >
          <span className="text-sm font-semibold">Request a written scope</span>
          <span className={`mt-0.5 text-xs ${intent === 'scope' ? 'text-paper/75' : 'text-muted'}`}>
            Timeline, architecture &amp; milestone quote
          </span>
        </button>
      </div>

      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company-website">Website</label>
        <input
          id="company-website"
          name="company-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-name" className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink">
            Your name
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Taylor"
            className="mt-2 min-h-11 w-full border border-line bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-ink focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="enquiry-email" className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink">
            Work email
          </label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@company.com"
            className="mt-2 min-h-11 w-full border border-line bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-ink focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="enquiry-type" className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink">
            What are you building?
          </label>
          <select
            id="enquiry-type"
            name="projectType"
            value={projectType}
            onChange={(e) => setProjectType(e.target.value)}
            className="mt-2 min-h-11 w-full border border-line bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
          >
            {projectTypes.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="enquiry-budget" className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink">
            Working budget <span className="font-normal text-muted">(optional)</span>
          </label>
          <select
            id="enquiry-budget"
            name="budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="mt-2 min-h-11 w-full border border-line bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
          >
            {budgetRanges.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="enquiry-message" className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink">
          What workflow or app task should this solve?
        </label>
        <textarea
          id="enquiry-message"
          name="message"
          required
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={
            intent === 'mockup'
              ? 'e.g. We manage 40 field jobs/week in spreadsheets and need a staff portal + iPhone checklist app...'
              : 'Briefly describe who will use it, the key task and your ideal launch window...'
          }
          className="mt-2 w-full border border-line bg-paper px-3.5 py-3 text-sm leading-6 text-ink placeholder:text-muted/70 focus:border-ink focus:outline-none"
        />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex min-h-12 items-center gap-2 bg-ink px-6 text-sm font-semibold text-paper-light transition-colors hover:bg-accent disabled:opacity-60"
        >
          <Send size={15} aria-hidden="true" />
          {FORM_ENDPOINT
            ? status === 'submitting'
              ? 'Sending...'
              : intent === 'mockup'
                ? 'Request my free mockup'
                : 'Send written scope request'
            : intent === 'mockup'
              ? 'Request my free mockup'
              : 'Prepare scope request'}
        </button>

        <button
          type="button"
          onClick={handleCopyBrief}
          className="inline-flex min-h-12 items-center gap-2 border border-line px-4 text-sm font-semibold text-ink transition-colors hover:border-ink hover:bg-paper"
        >
          {copiedBrief ? <Check size={15} className="text-accent" aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
          {copiedBrief ? 'Brief copied' : 'Copy brief'}
        </button>
      </div>

      <p className="mt-4 flex items-center gap-2 text-xs leading-5 text-muted">
        <ShieldCheck size={14} className="shrink-0 text-accent" aria-hidden="true" />
        <span>
          Direct reply from Matthew Alden within 1 business day · Zero obligation · Mutual NDA available
        </span>
      </p>

      {(status === 'ready' || status === 'error') && (
        <div role="status" className="mt-6 border-t border-ink pt-5">
          <p className="text-sm font-semibold text-ink">
            {status === 'error'
              ? 'Direct submission had a hiccup — send your prepared request in one click:'
              : 'Your request is formatted — send it directly to Matthew via your preferred inbox:'}
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={gmailHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('gmail_compose_click', { intent, projectType })}
              className="inline-flex min-h-11 items-center gap-2 bg-ink px-4 text-xs font-semibold text-paper-light transition-colors hover:bg-accent"
            >
              Send via Gmail Web
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a
              href={outlookHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('outlook_compose_click', { intent, projectType })}
              className="inline-flex min-h-11 items-center gap-2 border border-ink px-4 text-xs font-semibold text-ink transition-colors hover:bg-paper"
            >
              Send via Outlook Web
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a
              href={mailtoHref}
              onClick={() => trackEvent('mailto_compose_click', { intent, projectType })}
              className="inline-flex min-h-11 items-center gap-2 border border-line px-4 text-xs font-semibold text-muted transition-colors hover:border-ink hover:text-ink"
            >
              Open default mail app
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </form>
  );
}
