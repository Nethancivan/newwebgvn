import type { ReactNode } from 'react';
import type { Locale } from '@/content/site-url';
import { getDictionary } from '@/content/i18n';
import '@/app/globals.css';

export function SiteDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={getDictionary(locale).seo.language}>
      <body>{children}</body>
    </html>
  );
}
