import type { ReactNode } from 'react';
import { SiteDocument } from '@/components/layout/site-document';
import { getMetadata } from '@/content/metadata';

export const metadata = getMetadata('en');

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <SiteDocument locale="en">{children}</SiteDocument>;
}
