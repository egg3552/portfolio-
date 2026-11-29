export const SITE_URL = 'https://maportfolio.dev';
export const SITE_NAME = 'M.A. Studio';
export const SITE_TITLE =
  'M.A. Studio | Web, iOS & Android App Development';
export const SITE_DESCRIPTION =
  'Custom web, iOS and Android app development for UK businesses and founders. Work directly with Matthew Alden on customer portals, mobile apps and SaaS products.';

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const PERSON_ID = `${SITE_URL}/#matthew-alden`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export function absoluteUrl(path = '/') {
  return new URL(path, `${SITE_URL}/`).toString();
}
