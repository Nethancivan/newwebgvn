import type { CSSProperties } from "react";
import { partners, type PartnerLogo } from "../../content/partners";
import { partnersIntro } from "../../content/site";
import styles from "./clients-partners.module.css";
import { MarqueeMotion } from './marquee-motion';

function LogoList({ logos, duplicate = false }: { logos: readonly PartnerLogo[]; duplicate?: boolean }) {
  // Local WebP files are optimized in advance; the server renders the complete list.
  /* eslint-disable @next/next/no-img-element */
  return (
    <ul
      className={duplicate ? `${styles.list} ${styles.duplicate}` : styles.list}
      role="list"
      aria-hidden={duplicate || undefined}
    >
      {logos.map(({ file, alt, width, height }) => (
        <li className={styles.cell} key={file}>
          <img
            src={`/assets/partners/${file}`}
            alt={duplicate ? "" : alt}
            width={width}
            height={height}
            loading="lazy"
            decoding="async"
          />
        </li>
      ))}
    </ul>
  );
  /* eslint-enable @next/next/no-img-element */
}

export function ClientsPartners() {
  const midpoint = Math.ceil(partners.length / 2);
  const rows = partners.length > 12 ? [partners.slice(0, midpoint), partners.slice(midpoint)] : [partners];

  return (
    <section id="partners" className={`section-space ${styles.section}`} aria-labelledby="partners-title" tabIndex={-1}>
      <div className={`container ${styles.heading}`}>
        <p className={`eyebrow ${styles.eyebrow}`} lang="en">{partnersIntro.eyebrow}</p>
        <h2 className={`section-title ${styles.title}`} id="partners-title" data-reveal="up">
          {partnersIntro.heading.split(/(?<=\.) /u).map((line, index) => (
            <span key={line}>{index > 0 && ' '}{line}</span>
          ))}
        </h2>
        <p className={styles.description} data-reveal="up" data-reveal-order={1}>{partnersIntro.description}</p>
      </div>

      <MarqueeMotion heading={partnersIntro.logoHeading}>
          <div className={styles.window}>
            {rows.map((row) => (
              <div className={styles.row} key={row[0]?.file}>
                <div
                  className={styles.track}
                  style={{ "--duration": `${Math.max(44, row.length * 4.8)}s` } as CSSProperties}
                >
                  <LogoList logos={row} />
                  <LogoList logos={row} duplicate />
                </div>
              </div>
            ))}
          </div>
      </MarqueeMotion>
    </section>
  );
}
