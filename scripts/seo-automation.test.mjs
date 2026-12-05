import assert from 'node:assert/strict';
import { generateKeyPairSync } from 'node:crypto';
import test from 'node:test';
import { createServiceAccountJwt, submitSitemap } from './gsc-sync.mjs';
import {
  INDEXNOW_KEY,
  INDEXNOW_KEY_LOCATION,
  SITE_HOST,
  buildIndexNowPayload,
  extractSitemapUrls,
} from './submit-indexnow.mjs';

test('extractSitemapUrls parses canonical host URLs and ignores unrelated entries', () => {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://maportfolio.dev/</loc></url>
  <url><loc>https://maportfolio.dev/tools/app-cost-calculator/</loc></url>
  <url><loc>https://example.com/ignored/</loc></url>
</urlset>`;

  assert.deepEqual(extractSitemapUrls(xml), [
    'https://maportfolio.dev/',
    'https://maportfolio.dev/tools/app-cost-calculator/',
  ]);
});

test('buildIndexNowPayload deduplicates URLs and sets required IndexNow fields', () => {
  const payload = buildIndexNowPayload([
    'https://maportfolio.dev/',
    'https://maportfolio.dev/',
    'https://maportfolio.dev/services/',
  ]);

  assert.equal(payload.host, SITE_HOST);
  assert.equal(payload.key, INDEXNOW_KEY);
  assert.equal(payload.keyLocation, INDEXNOW_KEY_LOCATION);
  assert.deepEqual(payload.urlList, [
    'https://maportfolio.dev/',
    'https://maportfolio.dev/services/',
  ]);
});

test('createServiceAccountJwt builds a valid 3-part RS256 JWT assertion', () => {
  const { privateKey } = generateKeyPairSync('rsa', {
    modulusLength: 2048,
    privateKeyEncoding: { type: 'pkcs8', format: 'pem' },
    publicKeyEncoding: { type: 'spki', format: 'pem' },
  });

  const jwt = createServiceAccountJwt(
    { client_email: 'seo-bot@example.iam.gserviceaccount.com', private_key: privateKey },
    1700000000,
  );
  const parts = jwt.split('.');
  assert.equal(parts.length, 3);

  const header = JSON.parse(Buffer.from(parts[0], 'base64url').toString('utf8'));
  const claims = JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8'));
  assert.equal(header.alg, 'RS256');
  assert.equal(claims.iss, 'seo-bot@example.iam.gserviceaccount.com');
  assert.equal(claims.exp, 1700003600);
});

test('submitSitemap skips cleanly when GSC credentials are unset', async () => {
  const prevJson = process.env.GSC_SERVICE_ACCOUNT_JSON;
  const prevPath = process.env.GSC_SERVICE_ACCOUNT_PATH;
  delete process.env.GSC_SERVICE_ACCOUNT_JSON;
  delete process.env.GSC_SERVICE_ACCOUNT_PATH;
  try {
    const res = await submitSitemap();
    assert.deepEqual(res, { skipped: true });
  } finally {
    if (prevJson !== undefined) process.env.GSC_SERVICE_ACCOUNT_JSON = prevJson;
    if (prevPath !== undefined) process.env.GSC_SERVICE_ACCOUNT_PATH = prevPath;
  }
});
