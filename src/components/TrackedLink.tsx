'use client';

import Link from 'next/link';
import type { ComponentProps, MouseEvent } from 'react';
import {
  dispatchEnquiryPrefill,
  parseEnquiryPrefillFromSearch,
  trackEvent,
} from '@/lib/track';

type NextLinkProps = ComponentProps<typeof Link>;

export interface TrackedLinkProps extends NextLinkProps {
  eventName?: string;
  eventProps?: Record<string, string>;
}

export default function TrackedLink({
  eventName = 'cta_click',
  eventProps,
  onClick,
  href,
  ...rest
}: TrackedLinkProps) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    trackEvent(eventName, {
      destination: typeof href === 'string' ? href : String(href.pathname ?? ''),
      ...eventProps,
    });

    if (typeof href === 'string' && href.includes('#contact') && typeof window !== 'undefined') {
      const queryStart = href.indexOf('?');
      const hashStart = href.indexOf('#');
      if (queryStart !== -1 && queryStart < hashStart) {
        const search = href.slice(queryStart, hashStart);
        const prefill = parseEnquiryPrefillFromSearch(search);
        dispatchEnquiryPrefill(prefill);
      }

      if (window.location.pathname === '/' || window.location.pathname === '') {
        const contactEl = document.getElementById('contact');
        if (contactEl) {
          contactEl.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }

    onClick?.(e);
  };

  return <Link href={href} onClick={handleClick} {...rest} />;
}
