import { company, socialLinks } from '@/content/site';
import type { Dictionary } from '@/content/i18n';
import { Arrow } from '@/components/ui/common';
import styles from './contact.module.css';

export function Contact({ copy: { contact, footer, labels } }: { copy: Dictionary }) {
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
              <span className={styles.channel}>{labels.email}</span>
              <span className={styles.value}>{company.email}</span>
              <Arrow />
            </a>
            <a href={`tel:${company.phoneInternational}`} data-reveal="up" data-reveal-order={2}>
              <span className={styles.channel}>{labels.phone}</span>
              <span className={styles.value}>{footer.phone}</span>
              <Arrow />
            </a>
          </address>
          <nav className={styles.social} aria-labelledby="contact-social-title" data-reveal="up" data-reveal-order={3}>
            <p className="eyebrow" id="contact-social-title">{labels.socials}</p>
            <ul>
              {socialLinks.map(({ id, name, href }) => (
                <li key={id}>
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${company.name} ${labels.socialOn} ${name}`}>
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
