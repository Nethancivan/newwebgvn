import { hero, navigation } from '@/content/site';
import { Arrow, BrandLogo } from '@/components/ui/common';
import { MobileMenu } from './mobile-menu';
import styles from './layout.module.css';

export function Header() {
  return (
    <header className={styles.header}>
      <div className={`${styles.headerInner} container`}>
        <a href="#hero" className={styles.brand} aria-label="GOVIETNAMEZE, đầu trang">
          <BrandLogo eager alt="" />
        </a>
        <nav className={styles.desktopNav} aria-label="Điều hướng chính">
          {navigation.map(({ href, label }) => <a key={href} href={href} lang="en">{label}</a>)}
        </nav>
        <a className={`${styles.headerCta} button button-outline`} href={hero.contactCta.href}>
          {hero.contactCta.label} <Arrow />
        </a>
        <MobileMenu />
      </div>
    </header>
  );
}
