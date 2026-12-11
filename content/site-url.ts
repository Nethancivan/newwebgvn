const configuredUrl = process.env.SITE_URL?.trim();

function getSiteUrl() {
  if (!configuredUrl) return undefined;

  const url = new URL(configuredUrl);
  if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password || url.pathname !== '/' || url.search || url.hash) {
    throw new Error('SITE_URL must be an HTTP or HTTPS origin, without a path, query or fragment.');
  }

  return url;
}

export const siteUrl = getSiteUrl();
