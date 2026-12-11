import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Hero } from '@/components/sections/hero';
import { About, Approach, Expertise, SelectedWorks } from '@/components/sections/editorial';
import { ClientsPartners } from '@/components/sections/clients-partners';
import { Contact } from '@/components/sections/contact';
import { SectionMotion } from '@/components/ui/section-motion';
import { brandLogo } from '@/content/media';
import { company, seo } from '@/content/site';
import { siteUrl } from '@/content/site-url';

export const revalidate = 86400;

const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: company.name,
  legalName: company.legalName,
  alternateName: [company.shortName, company.internationalName],
  taxID: company.taxCode,
  description: seo.description,
  email: company.email,
  telephone: company.phoneInternational,
  address: company.address,
  ...(siteUrl && {
    '@id': new URL('#organization', siteUrl).href,
    url: siteUrl.href,
    logo: new URL(brandLogo.src, siteUrl).href,
  }),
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, '\\u003c') }} />
    </>
  );
}
