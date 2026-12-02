import Script from 'next/script';

const cfToken = process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN?.trim();
const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN?.trim();

export default function Analytics() {
  if (!cfToken && !plausibleDomain) {
    return null;
  }

  return (
    <>
      {cfToken && (
        <Script
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon={JSON.stringify({ token: cfToken })}
          strategy="afterInteractive"
        />
      )}
      {plausibleDomain && (
        <Script
          src="https://plausible.io/js/script.outbound-links.js"
          data-domain={plausibleDomain}
          strategy="afterInteractive"
        />
      )}
    </>
  );
}
