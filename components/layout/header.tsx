import type { Dictionary } from '@/content/i18n';
import type { Locale } from '@/content/site-url';
import { Arrow, BrandLogo } from '@/components/ui/common';
import { MobileMenu } from './mobile-menu';
import { LanguageSwitcher } from './language-switcher';
import styles from './layout.module.css';

export function Header({ copy: { hero, navigation, labels }, locale }: { copy: Dictionary; locale: Locale }) {
  return (
    <header className={styles.header}>
      <div className={`${styles.headerInner} container`}>
        <a href="#hero" className={styles.brand} aria-label={labels.brandTop}>
          <BrandLogo eager alt="" />
        </a>
        <nav className={styles.desktopNav} aria-label={labels.mainNav}>
          {navigation.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <LanguageSwitcher locale={locale} label={labels.language} vietnamese={labels.vietnamese} english={labels.english} />
        <a className={`${styles.headerCta} button button-outline`} href={hero.contactCta.href}>
          {hero.contactCta.label} <Arrow />
        </a>
        <MobileMenu navigation={navigation} contactCta={hero.contactCta} labels={labels.menu} />
      </div>
    </header>
  );
}
