import type { Dictionary } from '@/content/i18n';
import { heroMedia } from '@/content/media';
import { Arrow } from '@/components/ui/common';
import DitherVeil from '@/components/ui/dither-veil';
import styles from './hero.module.css';

export function Hero({ copy: { hero, labels, images } }: { copy: Dictionary }) {
  return (
    <section id="hero" aria-labelledby="hero-title" tabIndex={-1} className={styles.hero}>
      <div className={`${styles.inner} container`}>
        <p className={`eyebrow ${styles.kicker}`}><span aria-hidden="true" />{hero.eyebrow}</p>
        <div className={styles.titleBox}>
          <h1 id="hero-title" className={styles.title}>
            {hero.heading.map((line, index) => <span key={line}>{index > 0 && ' '}{line}</span>)}
          </h1>
        </div>
        <div className={`hero-veil ${styles.art}`}>
          <DitherVeil {...heroMedia} alt={images.hero} />
        </div>
        <div className={styles.support}>
          <p>{hero.description}</p>
          <div className={styles.actions}>
            <a className="button button-yellow" href={hero.contactCta.href}>{hero.contactCta.label} <Arrow /></a>
            <a className="button button-outline" href={hero.worksCta.href}>{hero.worksCta.label} <Arrow direction="right" /></a>
          </div>
        </div>
        <div className={styles.baseline}>
          <a href="#about" className={styles.scrollLink}><Arrow direction="down" /> {labels.scroll}</a>
        </div>
      </div>
    </section>
  );
}
