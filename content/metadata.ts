import type { Metadata } from 'next';
import { getDictionary } from './i18n';
import { socialImages } from './media';
import { company, socialLinks } from './site';
import { localePaths, siteUrl, type Locale } from './site-url';

export const localeUrls = {
  vi: new URL(localePaths.vi, siteUrl).href,
  en: new URL(localePaths.en, siteUrl).href,
};

export function getMetadata(locale: Locale): Metadata {
  const { seo } = getDictionary(locale);
  const alternateLocale = getDictionary(locale === 'vi' ? 'en' : 'vi').seo.locale;
  const { path, ...image } = socialImages[locale];
  const images = [{ ...image, url: new URL(path, siteUrl).href }];

  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: localeUrls[locale], languages: { ...localeUrls, 'x-default': localeUrls.vi } },
    robots: { index: true, follow: true },
    applicationName: company.name,
    openGraph: {
      type: 'website', locale: seo.locale, alternateLocale, siteName: company.name,
      title: seo.openGraphTitle, description: seo.socialDescription, url: localeUrls[locale], images,
    },
    twitter: { card: 'summary_large_image', title: seo.openGraphTitle, description: seo.socialDescription, images },
  };
}

export function getStructuredData(locale: Locale) {
  const { seo } = getDictionary(locale);
  const organizationId = new URL('#organization', siteUrl).href;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': new URL('#website', siteUrl).href,
        name: company.name,
        alternateName: company.alternateName,
        url: siteUrl.href,
        inLanguage: ['vi-VN', 'en'],
        publisher: { '@id': organizationId },
      },
      {
        '@type': 'WebPage',
        '@id': new URL('#webpage', localeUrls[locale]).href,
        name: seo.title,
        url: localeUrls[locale],
        inLanguage: seo.language,
        isPartOf: { '@id': new URL('#website', siteUrl).href },
      },
      {
        '@type': 'Organization',
        '@id': organizationId,
        name: company.name,
        alternateName: company.alternateName,
        legalName: company.legalName,
        url: siteUrl.href,
        description: seo.description,
        email: company.email,
        telephone: company.phoneInternational,
        taxID: company.taxCode,
        address: { '@type': 'PostalAddress', ...company.postalAddress },
        sameAs: socialLinks.map(({ href }) => href),
      },
    ],
  };
}
