import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Hero } from '@/components/sections/hero';
import { About, Approach, Expertise, SelectedWorks } from '@/components/sections/editorial';
import { ClientsPartners } from '@/components/sections/clients-partners';
import { Contact } from '@/components/sections/contact';
import { SectionMotion } from '@/components/ui/section-motion';
import { company, seo, socialLinks } from '@/content/site';
import { siteUrl } from '@/content/site-url';

export const revalidate = 86400;

const organizationId = new URL('#organization', siteUrl).href;
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': new URL('#website', siteUrl).href,
      name: company.name,
      alternateName: company.alternateName,
      url: siteUrl.href,
      inLanguage: seo.language,
      publisher: { '@id': organizationId },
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

export default function Page() {
  return (
    <>
      <a className="skip-link" href="#main">Chuyển đến nội dung</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Expertise />
        <SelectedWorks />
        <Approach />
        <ClientsPartners />
        <Contact />
      </main>
      <Footer />
      <SectionMotion />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
    </>
  );
}
