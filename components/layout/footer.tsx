import { company, navigation } from '@/content/site';
import { Arrow, BrandLogo } from '@/components/ui/common';
import styles from './layout.module.css';

export function Footer() {
  const year = new Intl.DateTimeFormat('vi', { year: 'numeric', timeZone: 'Asia/Ho_Chi_Minh' }).format();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerGrid}>
          <a href="#hero" className={styles.footerBrand} aria-label="GOVIETNAMEZE, đầu trang"><BrandLogo alt="" /></a>
          <div className={styles.legal}>
            <p className={styles.legalName}>{company.legalName}</p>
            <dl>
              <div><dt>Tên quốc tế</dt><dd lang="en">{company.internationalName}</dd></div>
              <div><dt>Tên viết tắt</dt><dd>{company.shortName}</dd></div>
              <div><dt>Mã số thuế</dt><dd>{company.taxCode}</dd></div>
              <div><dt>Địa chỉ</dt><dd>{company.address}</dd></div>
            </dl>
          </div>
          <nav className={styles.footerNav} id="footer-navigation" aria-label="Điều hướng cuối trang">
            {navigation.map(({ label, href }) => <a key={href} href={href} lang="en">{label}</a>)}
          </nav>
          <address className={styles.footerLinks}>
            <a href={`mailto:${company.email}`}>{company.email}</a>
            <a href={`tel:${company.phoneInternational}`}>{company.phone}</a>
          </address>
        </div>
        <div className={styles.footerBottom}>
          <small lang="en">© {year} {company.name}. All rights reserved.</small>
          <a href="#hero">Về đầu trang <Arrow /></a>
        </div>
      </div>
    </footer>
  );
}
