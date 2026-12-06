export const SITE_URL = 'https://maportfolio.dev';
export const SITE_NAME = 'M.A. Studio';
export const SITE_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || 'matthewalden4@yahoo.com';
export const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT?.trim() || '';
export const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL?.trim() || '';
export const LINKEDIN_URL = process.env.NEXT_PUBLIC_LINKEDIN_URL?.trim() || '';

export const SITE_TITLE =
  'M.A. Studio | Web, iOS & Android App Development UK';
export const SITE_DESCRIPTION =
  'Custom web, iOS & Android app development for UK businesses and founders. Web apps from £2,500, bespoke websites £500 — built directly with Matthew Alden.';
export const OG_IMAGE = '/og-ma-studio-apps.png';
export const SITE_LAST_UPDATED = '2026-12-06';

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const PERSON_ID = `${SITE_URL}/#matthew-alden`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export function absoluteUrl(path = '/') {
  return new URL(path, `${SITE_URL}/`).toString();
}
