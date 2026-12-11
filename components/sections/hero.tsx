import { hero } from '@/content/site';
import { heroMedia } from '@/content/media';
import { Arrow, BrandLogo, EditorialImage } from '@/components/ui/common';
import styles from './hero.module.css';

export function Hero() {
  return (
    <section id="hero" aria-labelledby="hero-title" tabIndex={-1} className={styles.hero}>
      <div className={`${styles.inner} container editorial-grid`}>
        <p className={`eyebrow ${styles.kicker}`}><span aria-hidden="true" />{hero.eyebrow}</p>
        <h1 id="hero-title" className={styles.title}>
          {hero.heading.map((line, index) => <span key={line}>{index > 0 && ' '}{line}</span>)}
        </h1>
        <div className={styles.art}>
          <figure className={styles.portrait}>
            <EditorialImage image={heroMedia} sizes="(max-width: 767px) calc(100vw - 44px), (max-width: 1100px) 48vw, 600px" eager />
          </figure>
          <BrandLogo className={styles.signature} eager />
        </div>
        <div className={styles.support}>
          <p>{hero.description}</p>
          <div className={styles.actions}>
            <a className="button button-yellow" href={hero.contactCta.href}>{hero.contactCta.label} <Arrow /></a>
            <a className="button button-outline" href={hero.worksCta.href}>{hero.worksCta.label} <Arrow direction="right" /></a>
          </div>
        </div>
        <div className={styles.baseline}>
          <a href="#about" className={styles.scrollLink}><Arrow direction="down" /> Cuộn để khám phá</a>
        </div>
      </div>
    </section>
  );
}
