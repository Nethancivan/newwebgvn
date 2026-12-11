import { company, contact } from '@/content/site';
import { Arrow } from '@/components/ui/common';
import styles from './contact.module.css';

const socialLinks = [
  { id: 'facebook', name: 'Facebook', href: 'https://www.facebook.com/govietnameze' },
  { id: 'instagram', name: 'Instagram', href: 'https://www.instagram.com/govietnameze/' },
  { id: 'threads', name: 'Threads', href: 'https://www.threads.com/@govietnameze' },
];

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className={`section-space ${styles.contact}`} tabIndex={-1}>
      <div className={`${styles.layout} container editorial-grid`}>
        <div className={styles.intro} data-reveal="up">
          <p className="eyebrow" lang="en">{contact.eyebrow}</p>
          <h2 id="contact-title" className="section-title">{contact.heading}</h2>
          <p className={styles.description}>{contact.description}</p>
        </div>
        <div className={styles.channels}>
          <address className={styles.direct}>
            <a href={`mailto:${company.email}`} data-reveal="up" data-reveal-order={1}>
              <span className={styles.channel}>Email</span>
              <span className={styles.value}>{company.email}</span>
              <Arrow />
            </a>
            <a href={`tel:${company.phoneInternational}`} data-reveal="up" data-reveal-order={2}>
              <span className={styles.channel}>Điện thoại</span>
              <span className={styles.value}>{company.phone}</span>
              <Arrow />
            </a>
          </address>
          <nav className={styles.social} aria-labelledby="contact-social-title" data-reveal="up" data-reveal-order={3}>
            <p className="eyebrow" id="contact-social-title">Kết nối với GVN</p>
            <ul>
              {socialLinks.map(({ id, name, href }) => (
                <li key={id}>
                  <a href={href} target="_blank" rel="noopener noreferrer" lang="en" aria-label={`${company.name} on ${name}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element -- Local brand vectors need no image optimization. */}
                    <img src={`/assets/social/${id}.svg`} alt="" width={26} height={26} loading="lazy" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}
