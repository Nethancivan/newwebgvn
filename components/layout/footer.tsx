import { company } from '@/content/site';
import type { Dictionary } from '@/content/i18n';
import { Arrow, BrandLogo } from '@/components/ui/common';
import styles from './layout.module.css';

export function Footer({ copy: { footer, navigation, labels, seo } }: { copy: Dictionary }) {
  const year = new Intl.DateTimeFormat(seo.language, { year: 'numeric', timeZone: 'Asia/Ho_Chi_Minh' }).format();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerGrid}>
          <a href="#hero" className={styles.footerBrand} aria-label={labels.brandTop}><BrandLogo alt="" /></a>
          <div className={styles.legal}>
            <p className={styles.legalName}>{footer.name}</p>
            <dl>
              {footer.international && <div><dt>{footer.international}</dt><dd lang="en">{company.internationalName}</dd></div>}
              <div><dt>{footer.short}</dt><dd>{company.shortName}</dd></div>
              <div><dt>{footer.tax}</dt><dd>{company.taxCode}</dd></div>
              <div><dt>{footer.addressLabel}</dt><dd>{footer.address}</dd></div>
            </dl>
          </div>
          <nav className={styles.footerNav} id="footer-navigation" aria-label={labels.footerNav}>
            {navigation.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <address className={styles.footerLinks}>
            <a href={`mailto:${company.email}`}>{company.email}</a>
            <a href={`tel:${company.phoneInternational}`}>{footer.phone}</a>
          </address>
        </div>
        <div className={styles.footerBottom}>
          <small>© {year} {company.name}. {footer.rights}</small>
          <a href="#hero">{labels.toTop} <Arrow /></a>
        </div>
      </div>
    </footer>
  );
}
