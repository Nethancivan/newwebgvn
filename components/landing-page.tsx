import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import { ClientsPartners } from '@/components/sections/clients-partners';
import { Contact } from '@/components/sections/contact';
import { About, Approach, Expertise, SelectedWorks } from '@/components/sections/editorial';
import { Hero } from '@/components/sections/hero';
import { Leadership } from '@/components/sections/leadership';
import { SectionMotion } from '@/components/ui/section-motion';
import { getDictionary } from '@/content/i18n';
import { getStructuredData } from '@/content/metadata';
import type { Locale } from '@/content/site-url';

export function LandingPage({ locale }: { locale: Locale }) {
  const copy = getDictionary(locale);

  return (
    <>
      <a className="skip-link" href="#main">{copy.labels.skip}</a>
      <Header locale={locale} copy={copy} />
      <main id="main" tabIndex={-1}>
        <Hero copy={copy} />
        <About copy={copy} />
        <Expertise copy={copy} />
        <SelectedWorks copy={copy} />
        <Approach copy={copy} />
        <Leadership {...copy.leadership} portraitLabel={copy.images.portrait} />
        <ClientsPartners copy={copy} />
        <Contact copy={copy} />
      </main>
      <Footer copy={copy} />
      <SectionMotion />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getStructuredData(locale)).replace(/</g, '\\u003c') }} />
    </>
  );
}
