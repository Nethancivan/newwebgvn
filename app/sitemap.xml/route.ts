import { localeUrls } from '@/content/metadata';

export const dynamic = 'force-static';

export function GET() {
  const languageLinks = Object.entries({ ...localeUrls, 'x-default': localeUrls.vi })
    .map(([locale, url]) => `    <xhtml:link rel="alternate" hreflang="${locale}" href="${url}"/>`).join('\n');
  const pages = Object.values(localeUrls)
    .map((url) => `  <url>\n    <loc>${url}</loc>\n${languageLinks}\n  </url>`).join('\n');

  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pages}
</urlset>`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
