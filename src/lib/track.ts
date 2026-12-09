export type EnquiryIntent = 'mockup' | 'scope';

export interface EnquiryPrefill {
  intent?: EnquiryIntent;
  pkg?: string;
  budget?: string;
  notes?: string;
}

declare global {
  interface Window {
    plausible?: (eventName: string, options?: { props?: Record<string, string> }) => void;
    gtag?: (command: 'event', eventName: string, params?: Record<string, string>) => void;
    dataLayer?: Array<Record<string, unknown>>;
    __maTrackLog?: Array<{ event: string; props?: Record<string, string>; ts: number }>;
  }
}

export function trackEvent(eventName: string, props?: Record<string, string>) {
  if (typeof window === 'undefined') return;

  if (typeof window.plausible === 'function') {
    window.plausible(eventName, props ? { props } : undefined);
  }
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, props);
  } else if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: eventName, ...props });
  }

  const entry = { event: eventName, props, ts: Date.now() };
  if (Array.isArray(window.__maTrackLog)) {
    window.__maTrackLog.push(entry);
  } else {
    window.__maTrackLog = [entry];
  }

  window.dispatchEvent(new CustomEvent('ma_track', { detail: entry }));
}

export function dispatchEnquiryPrefill(prefill: EnquiryPrefill) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent<EnquiryPrefill>('ma_prefill_enquiry', { detail: prefill }));
}

export function buildContactHref(prefill: EnquiryPrefill = {}) {
  const params = new URLSearchParams();
  if (prefill.intent) params.set('intent', prefill.intent);
  if (prefill.pkg) params.set('package', prefill.pkg);
  if (prefill.budget) params.set('budget', prefill.budget);
  if (prefill.notes) params.set('notes', prefill.notes);
  const query = params.toString();
  return query ? `/?${query}#contact` : '/#contact';
}

export function parseEnquiryPrefillFromSearch(search: string): EnquiryPrefill {
  const params = new URLSearchParams(search);
  const intentParam = params.get('intent');
  const intent: EnquiryIntent | undefined =
    intentParam === 'mockup' || intentParam === 'scope' ? intentParam : undefined;
  return {
    intent,
    pkg: params.get('package') ?? undefined,
    budget: params.get('budget') ?? undefined,
    notes: params.get('notes') ?? undefined,
  };
}
