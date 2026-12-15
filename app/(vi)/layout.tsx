import type { ReactNode } from 'react';
import { SiteDocument } from '@/components/layout/site-document';
import { getMetadata } from '@/content/metadata';

export const metadata = getMetadata('vi');

export default function VietnameseLayout({ children }: { children: ReactNode }) {
  return <SiteDocument locale="vi">{children}</SiteDocument>;
}
