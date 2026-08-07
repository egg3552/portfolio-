export const SITE_URL = 'https://maportfolio.dev';
export const SITE_NAME = 'M.A. Studio';
export const SITE_TITLE =
  'M.A. Studio | Bespoke Websites, Web Apps & Tailored SEO';
export const SITE_DESCRIPTION =
  'Founder-led UK studio building bespoke business websites, custom web applications, and tailored SEO for every public-facing product.';

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const PERSON_ID = `${SITE_URL}/#matthew-alden`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export function absoluteUrl(path = '/') {
  return new URL(path, `${SITE_URL}/`).toString();
}
