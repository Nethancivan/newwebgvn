import { company, contact } from '@/content/site';
import { Arrow } from '@/components/ui/common';
import { ContactForm } from './contact-form';
import styles from './contact.module.css';

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className={`section-space ${styles.contact}`} tabIndex={-1}>
      <div className={`${styles.layout} container editorial-grid`}>
        <div className={styles.intro}>
          <p className="eyebrow" lang="en">{contact.eyebrow}</p>
          <h2 id="contact-title" className="section-title">{contact.heading}</h2>
          <p className={styles.description}>{contact.description}</p>
          <address className={styles.direct}>
            <a href={`mailto:${company.email}`} className="text-link">{company.email} <Arrow /></a>
            <a href={`tel:${company.phoneInternational}`} className="text-link">{company.phone} <Arrow /></a>
          </address>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
