import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { company, seo } from '@/content/site';
import { socialImage } from '@/content/media';
import { siteUrl } from '@/content/site-url';
import './globals.css';

const { path, ...shareImage } = socialImage;
const shareImages = [{ ...shareImage, url: new URL(path, siteUrl).href }];

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  alternates: { canonical: siteUrl.href },
  robots: { index: true, follow: true },
  applicationName: company.name,
  openGraph: {
    type: 'website',
    locale: seo.locale,
    siteName: company.name,
    title: seo.openGraphTitle,
    description: seo.socialDescription,
    url: siteUrl.href,
    images: shareImages,
  },
  twitter: {
    card: 'summary_large_image',
    title: seo.twitterTitle,
    description: seo.socialDescription,
    images: shareImages,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={seo.language}>
      <body>{children}</body>
    </html>
  );
}
