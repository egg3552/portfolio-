import { createSign } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const DEFAULT_SITE_URL = 'https://maportfolio.dev/';
export const DEFAULT_SITEMAP_URL = 'https://maportfolio.dev/sitemap.xml';
const GOOGLE_TOKEN_URL = 'https://oauth2.googleapis.com/token';
const GSC_SCOPE = 'https://www.googleapis.com/auth/webmasters';

function base64Url(input) {
  return Buffer.from(input)
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

export function createServiceAccountJwt(credentials, nowSeconds = Math.floor(Date.now() / 1000)) {
  const header = base64Url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claimSet = base64Url(
    JSON.stringify({
      iss: credentials.client_email,
      scope: GSC_SCOPE,
      aud: GOOGLE_TOKEN_URL,
      exp: nowSeconds + 3600,
      iat: nowSeconds,
    }),
  );

  const signingInput = `${header}.${claimSet}`;
  const signer = createSign('RSA-SHA256');
  signer.update(signingInput);
  signer.end();
  const signature = base64Url(signer.sign(credentials.private_key));

  return `${signingInput}.${signature}`;
}

export async function loadCredentials() {
  const inline = process.env.GSC_SERVICE_ACCOUNT_JSON?.trim();
  if (inline) {
    return JSON.parse(inline);
  }
  const credPath = process.env.GSC_SERVICE_ACCOUNT_PATH?.trim();
  if (credPath) {
    return JSON.parse(await readFile(path.resolve(credPath), 'utf8'));
  }
  return null;
}

async function fetchAccessToken(credentials) {
  const assertion = createServiceAccountJwt(credentials);
  const res = await fetch(GOOGLE_TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion,
    }),
  });
  const data = await res.json();
  if (!res.ok || !data.access_token) {
    throw new Error(`Google OAuth token exchange failed (HTTP ${res.status}): ${JSON.stringify(data)}`);
  }
  return data.access_token;
}

export async function submitSitemap({
  siteUrl = process.env.GSC_SITE_URL?.trim() || DEFAULT_SITE_URL,
  sitemapUrl = DEFAULT_SITEMAP_URL,
} = {}) {
  const credentials = await loadCredentials();
  if (!credentials) {
    console.log('GSC API: skipped (GSC_SERVICE_ACCOUNT_JSON not configured).');
    return { skipped: true };
  }

  const token = await fetchAccessToken(credentials);
  const endpoint = `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(
    siteUrl,
  )}/sitemaps/${encodeURIComponent(sitemapUrl)}`;

  const res = await fetch(endpoint, {
    method: 'PUT',
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`GSC sitemap submit failed (HTTP ${res.status}): ${body}`);
  }

  console.log(`GSC API: submitted sitemap ${sitemapUrl} for ${siteUrl} (HTTP ${res.status}).`);
  return { skipped: false, status: res.status };
}

export async function pullReport({
  siteUrl = process.env.GSC_SITE_URL?.trim() || DEFAULT_SITE_URL,
  days = Number(process.env.GSC_REPORT_DAYS || 28),
} = {}) {
  const credentials = await loadCredentials();
  if (!credentials) {
    throw new Error(
      'Set GSC_SERVICE_ACCOUNT_JSON or GSC_SERVICE_ACCOUNT_PATH to pull Google Search Console reports.',
    );
  }

  const token = await fetchAccessToken(credentials);
  const endDate = new Date();
  const startDate = new Date(endDate.getTime() - days * 24 * 60 * 60 * 1000);
  const fmt = (d) => d.toISOString().slice(0, 10);

  const queryEndpoint = `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(
    siteUrl,
  )}/searchAnalytics/query`;
  const sitemapsEndpoint = `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(
    siteUrl,
  )}/sitemaps`;

  const [queriesRes, pagesRes, sitemapsRes] = await Promise.all([
    fetch(queryEndpoint, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        startDate: fmt(startDate),
        endDate: fmt(endDate),
        dimensions: ['query'],
        rowLimit: 25,
      }),
    }),
    fetch(queryEndpoint, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        startDate: fmt(startDate),
        endDate: fmt(endDate),
        dimensions: ['page'],
        rowLimit: 25,
      }),
    }),
    fetch(sitemapsEndpoint, {
      headers: { Authorization: `Bearer ${token}` },
    }),
  ]);

  if (!queriesRes.ok || !pagesRes.ok || !sitemapsRes.ok) {
    throw new Error(
      `GSC report request failed: queries=${queriesRes.status}, pages=${pagesRes.status}, sitemaps=${sitemapsRes.status}`,
    );
  }

  const [queriesData, pagesData, sitemapsData] = await Promise.all([
    queriesRes.json(),
    pagesRes.json(),
    sitemapsRes.json(),
  ]);

  console.log(`=== GSC Report (${fmt(startDate)} -> ${fmt(endDate)}) for ${siteUrl} ===`);
  console.log('\nSitemaps:');
  for (const sm of sitemapsData.sitemap || []) {
    console.log(`  ${sm.path} | lastSubmitted=${sm.lastSubmitted} | errors=${sm.errors} | warnings=${sm.warnings}`);
  }

  console.log('\nTop Pages:');
  for (const row of pagesData.rows || []) {
    console.log(
      `  ${row.keys[0]} | clicks=${row.clicks} | impr=${row.impressions} | ctr=${(row.ctr * 100).toFixed(1)}% | pos=${row.position.toFixed(1)}`,
    );
  }

  console.log('\nTop Queries:');
  for (const row of queriesData.rows || []) {
    console.log(
      `  ${row.keys[0]} | clicks=${row.clicks} | impr=${row.impressions} | ctr=${(row.ctr * 100).toFixed(1)}% | pos=${row.position.toFixed(1)}`,
    );
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const command = process.argv[2] || 'submit-sitemap';
  if (command === 'submit-sitemap') {
    await submitSitemap();
  } else if (command === 'report') {
    await pullReport();
  } else {
    console.error(`Unknown command: ${command}. Use "submit-sitemap" or "report".`);
    process.exit(1);
  }
}
