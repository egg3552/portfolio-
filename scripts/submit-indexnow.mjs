import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const SITE_HOST = 'maportfolio.dev';
export const INDEXNOW_KEY = '8f3a9d4e7c2b1a6f5e8d0c4b3a2e1f9d';
export const INDEXNOW_KEY_LOCATION = `https://${SITE_HOST}/${INDEXNOW_KEY}.txt`;
export const SITEMAP_URL = `https://${SITE_HOST}/sitemap.xml`;
export const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow';

export function extractSitemapUrls(xml) {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map((match) => match[1].trim())
    .filter((url) => url.startsWith(`https://${SITE_HOST}/`));
}

export function buildIndexNowPayload(urls) {
  return {
    host: SITE_HOST,
    key: INDEXNOW_KEY,
    keyLocation: INDEXNOW_KEY_LOCATION,
    urlList: [...new Set(urls)],
  };
}

async function loadUrls() {
  const localSitemap = path.resolve('out/sitemap.xml');
  try {
    const xml = await readFile(localSitemap, 'utf8');
    const urls = extractSitemapUrls(xml);
    if (urls.length > 0) return urls;
  } catch {
    // fall back to live sitemap
  }

  const res = await fetch(`${SITEMAP_URL}?t=${Date.now()}`);
  if (!res.ok) {
    throw new Error(`Failed to fetch ${SITEMAP_URL}: HTTP ${res.status}`);
  }
  return extractSitemapUrls(await res.text());
}

async function waitForKeyFile(maxAttempts = 6, delayMs = 5000) {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const res = await fetch(`${INDEXNOW_KEY_LOCATION}?t=${Date.now()}`);
      if (res.ok) {
        const body = (await res.text()).trim();
        if (body === INDEXNOW_KEY) return true;
      }
    } catch {
      // retry
    }
    if (attempt < maxAttempts) {
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }
  return false;
}

export async function submitIndexNow() {
  const keyReady = await waitForKeyFile();
  if (!keyReady) {
    throw new Error(`IndexNow key file not reachable at ${INDEXNOW_KEY_LOCATION}`);
  }

  const urls = await loadUrls();
  if (urls.length === 0) {
    throw new Error('No URLs found in sitemap.xml for IndexNow submission.');
  }

  const payload = buildIndexNowPayload(urls);
  const res = await fetch(INDEXNOW_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });

  if (res.status !== 200 && res.status !== 202) {
    const text = await res.text().catch(() => '');
    throw new Error(`IndexNow returned HTTP ${res.status}: ${text}`);
  }

  console.log(`IndexNow: submitted ${payload.urlList.length} URLs (HTTP ${res.status}).`);
  return { status: res.status, count: payload.urlList.length };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await submitIndexNow();
}
