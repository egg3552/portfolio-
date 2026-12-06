'use client';

import { ArrowUpRight, Check, Copy, Send } from 'lucide-react';
import { useMemo, useState, type FormEvent } from 'react';
import { FORM_ENDPOINT, SITE_EMAIL } from '@/lib/site';
import { trackEvent } from '@/lib/track';

const projectTypes = [
  'Bespoke business website (£500 fixed)',
  'Custom web application (from £2,500)',
  'iOS or Android mobile app',
  'Web + mobile app suite',
  'Not sure yet — help me scope it',
];

const budgetRanges = [
  '£500 (bespoke 5-page website)',
  '£2,500 – £5,000',
  '£5,000 – £10,000',
  '£10,000+',
  'Need a rough quote first',
];

export default function EnquiryForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState(projectTypes[1]);
  const [budget, setBudget] = useState(budgetRanges[1]);
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'ready' | 'error'>('idle');
  const [copiedBrief, setCopiedBrief] = useState(false);

  const formattedSubject = `Project enquiry — ${projectType} (${name.trim() || 'M.A. Studio'})`;

  const formattedBody = useMemo(
    () =>
      [
        `Name: ${name.trim() || '(not provided)'}`,
        `Reply email: ${email.trim() || '(not provided)'}`,
        `Project type: ${projectType}`,
        `Budget range: ${budget}`,
        '',
        'Project details:',
        message.trim() || '(describe what users need to do and ideal launch date)',
      ].join('\n'),
    [budget, email, message, name, projectType],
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

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (honeypot) return;

    trackEvent('enquiry_form_submit', { projectType, budget });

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
      trackEvent('brief_copy');
      window.setTimeout(() => setCopiedBrief(false), 2500);
    } catch {
      setCopiedBrief(false);
    }
  };

  if (status === 'sent') {
    return (
      <div
        role="status"
        className="mt-10 border border-ink bg-paper-light p-6 sm:p-8"
      >
        <p className="section-label text-accent">Enquiry received</p>
        <h3 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-ink">
          Thanks, {name.trim() || 'your brief is on its way'}.
        </h3>
        <p className="mt-3 max-w-xl text-sm leading-6 text-muted">
          Matthew typically replies within one UK business hour with follow-up questions or a written scope outline.
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus('idle');
            setMessage('');
          }}
          className="mt-6 inline-flex min-h-11 items-center border-b border-ink text-sm font-semibold text-ink hover:border-accent hover:text-accent"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-10 border border-ink bg-paper-light p-6 sm:p-8"
      aria-label="Project enquiry form"
    >
      <p className="section-label text-accent">Start a project brief</p>
      <p className="mt-2 text-sm leading-6 text-muted">
        Fill in a few lines below — works cleanly in browser Gmail, Outlook Web or your email app without needing a desktop mail client configured.
      </p>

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
            Your email
          </label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@company.co.uk"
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
            Working budget range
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
          Who will use it and what should it do?
        </label>
        <textarea
          id="enquiry-message"
          name="message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Briefly describe the main user task, any must-have features and your ideal launch window..."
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
              : 'Send project brief'
            : 'Prepare brief to send'}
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

      {(status === 'ready' || status === 'error') && (
        <div role="status" className="mt-6 border-t border-ink pt-5">
          <p className="text-sm font-semibold text-ink">
            {status === 'error'
              ? 'Direct submission had a hiccup — send your prepared brief in one click:'
              : 'Brief ready — pick how you want to send it to Matthew:'}
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={gmailHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('gmail_compose_click')}
              className="inline-flex min-h-11 items-center gap-2 bg-ink px-4 text-xs font-semibold text-paper-light transition-colors hover:bg-accent"
            >
              Send via Gmail Web
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a
              href={outlookHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('outlook_compose_click')}
              className="inline-flex min-h-11 items-center gap-2 border border-ink px-4 text-xs font-semibold text-ink transition-colors hover:bg-paper"
            >
              Send via Outlook Web
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a
              href={mailtoHref}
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
