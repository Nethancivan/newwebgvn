'use client';

import { useState, type CSSProperties } from 'react';
import type { LeadershipProfile } from '@/content/leadership';
import { SectionHeading } from '@/components/ui/common';
import styles from './leadership.module.css';

export function Leadership({ heading, profiles, portraitLabel }: {
  heading: string;
  profiles: readonly LeadershipProfile[];
  portraitLabel: string;
}) {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section id="leadership" aria-labelledby="leadership-title" className={`section-space ${styles.section}`} tabIndex={-1}>
      <div className="container">
        <SectionHeading id="leadership-title" eyebrow="05 / LEADERSHIP" reveal>{heading}</SectionHeading>
        <div className={styles.grid}>
          {profiles.map((profile, index) => (
            <article
              key={profile.id}
              aria-labelledby={`${profile.id}-name`}
              className={styles.profile}
              style={{ '--profile-column': index + 1, '--portrait-position': profile.position } as CSSProperties}
              data-reveal="profile"
              data-reveal-order={index}
              data-active={active === profile.id || undefined}
            >
              <picture className={styles.portrait}>
                <img
                  src={`/assets/leadership/${profile.id}.webp`}
                  srcSet={`/assets/leadership/${profile.id}-480.webp 480w, /assets/leadership/${profile.id}.webp 900w`}
                  sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1599px) 28vw, 450px"
                  width={900}
                  height={1200}
                  alt={`${portraitLabel} ${profile.name}`}
                  loading="lazy"
                  decoding="async"
                />
              </picture>
              <h3 id={`${profile.id}-name`} className={styles.name} lang="vi">{profile.name}</h3>
              <p className={styles.role} lang="en">{profile.role}</p>
              <hr className={styles.rule} />
              <blockquote className={styles.quote}>
                <button
                  type="button"
                  className={styles.quoteButton}
                  aria-pressed={active === profile.id}
                  onClick={() => setActive((previous) => previous === profile.id ? null : profile.id)}
                >
                  <span className={styles.mark} aria-hidden="true">“</span>
                  <span>{profile.quote}<span aria-hidden="true">”</span></span>
                </button>
              </blockquote>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
