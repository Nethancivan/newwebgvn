import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { company, seo } from '@/content/site';
import { socialImage } from '@/content/media';
import { siteUrl } from '@/content/site-url';
import './globals.css';

const shareImages = siteUrl ? [{
  url: new URL(socialImage, siteUrl), width: 1200, height: 630, alt: 'GOVIETNAMEZE',
}] : undefined;

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: seo.title,
  description: seo.description,
  alternates: siteUrl ? { canonical: siteUrl } : undefined,
  applicationName: company.name,
  icons: { apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }] },
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    siteName: company.name,
    title: seo.title,
    description: seo.description,
    url: siteUrl,
    images: shareImages,
  },
  twitter: {
    card: shareImages ? 'summary_large_image' : 'summary',
    title: seo.title,
    description: seo.description,
    images: shareImages,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
