import type { Dictionary } from '@/content/i18n';
import { aboutMedia, projectMedia } from '@/content/media';
import { Arrow, EditorialImage, SectionHeading } from '@/components/ui/common';
import styles from './editorial.module.css';

export function About({ copy: { about, images } }: { copy: Dictionary }) {
  return (
    <section id="about" className={`section-space ${styles.about}`} aria-labelledby="about-title" tabIndex={-1}>
      <div className="container">
        <SectionHeading id="about-title" eyebrow={about.eyebrow} description={about.description} reveal>
          {about.heading.split(/(?<=\.) /u).map((line, index) => <span key={line}>{index > 0 && ' '}{line}</span>)}
        </SectionHeading>
        <div className={`${styles.aboutStory} editorial-grid`}>
          <figure className={styles.aboutImage} data-reveal="image">
            <EditorialImage image={{ ...aboutMedia, alt: images.about }} sizes="(max-width: 767px) 90vw, (max-width: 1199px) 62vw, 880px" />
          </figure>
          <p className={styles.statement} data-reveal="up" data-reveal-order={1}>{about.statement.split(/(?<=\.) /u).map((line, index) => (
            <span key={line}>{index > 0 && ' '}{line}</span>
          ))}</p>
        </div>
        <div className={styles.values}>
          {[about.vision, about.mission].map(({ label, title, description }, index) => (
            <div className={styles.value} key={title} data-reveal="up" data-reveal-order={index}>
              {label && <p className="eyebrow" lang="en">{label}</p>}
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Expertise({ copy: { expertise, pillars, labels } }: { copy: Dictionary }) {
  return (
    <section id="expertise" className={`section-space ${styles.expertise}`} aria-labelledby="expertise-title" tabIndex={-1}>
      <div className="container">
        <SectionHeading id="expertise-title" eyebrow={expertise.eyebrow} description={expertise.description} reveal>
          {expertise.heading}
        </SectionHeading>
        <div className={styles.pillars}>
          {pillars.map((pillar) => (
            <article key={pillar.id} className={`${styles.pillar} editorial-grid`} aria-labelledby={`pillar-${pillar.id}`}>
              <header className={styles.pillarIntro} data-reveal="up">
                <p className="eyebrow" lang="en">{pillar.number} / {pillar.titleEn}</p>
                <h3 id={`pillar-${pillar.id}`}>{pillar.title}</h3>
                <p>{pillar.summary}</p>
              </header>
              <div className={styles.services}>
                {pillar.services.map((service, index) => (
                  <div className={styles.service} key={service.id} data-reveal="up" data-reveal-order={index}>
                    <details id={service.id}>
                      <summary>
                        <span className={styles.serviceNumber}>{service.number}</span>
                        <span className={styles.serviceTitle} lang={service.id === 'creative-art-direction' ? 'en' : undefined}>{service.title}</span>
                        <span className={styles.serviceToggle} aria-hidden="true" />
                      </summary>
                      <div className={styles.serviceBody}>
                        <p>{service.description}</p>
                        <p><strong>{labels.deliverables}</strong> {service.deliverables}</p>
                      </div>
                    </details>
                    <p className={styles.mobileServiceDescription}>{service.description}</p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
        <a className={`button button-ink ${styles.expertiseCta}`} href={expertise.cta.href}>{expertise.cta.label} <Arrow /></a>
      </div>
    </section>
  );
}

export function SelectedWorks({ copy: { works, projects, images, labels } }: { copy: Dictionary }) {
  return (
    <section id="works" className={`section-space ${styles.works}`} aria-labelledby="works-title" tabIndex={-1}>
      <div className="container">
        <SectionHeading id="works-title" eyebrow={works.eyebrow} description={works.description} reveal>{works.heading}</SectionHeading>
        <div className={styles.projects}>
          {projects.filter((project) => project.published).map((project) => (
            <article key={project.id} className={`${styles.project} editorial-grid`}>
              <figure className={styles.projectImage} data-reveal="image">
                <EditorialImage image={{ ...projectMedia[project.id], alt: images[project.id] }} sizes="(max-width: 767px) 90vw, (max-width: 1199px) 58vw, 880px" />
              </figure>
              <div className={styles.projectText} data-reveal="up" data-reveal-order={1}>
                <p className={styles.projectYear}>{project.year}</p>
                <h3 className={project.title.includes(' — ') ? styles.projectTitleWithSubtitle : undefined}>
                  {project.title.split(/(?<= —) /).map((line, index) => (
                    <span key={line}>{index > 0 && ' '}{line}</span>
                  ))}
                </h3>
                <p className={styles.projectRole}>{project.role}</p>
                <p>{project.summary}</p>
                {project.url && <a className="text-link" href={project.url}>{labels.viewProject} <Arrow /></a>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Approach({ copy: { approach, approachSteps, seo } }: { copy: Dictionary }) {
  return (
    <section id="approach" className="section-space" aria-labelledby="approach-title" tabIndex={-1}>
      <div className="container">
        <SectionHeading id="approach-title" eyebrow={approach.eyebrow} description={approach.description} reveal>{approach.heading}</SectionHeading>
        <ol className={styles.steps}>
          {approachSteps.map((step, index) => (
            <li key={step.number} className={styles.step} data-reveal="up" data-reveal-order={index}>
              <span className={styles.stepNumber} aria-hidden="true">{step.number}</span>
              {seo.language === 'vi' && <p lang="en" className="eyebrow">{step.titleEn}</p>}
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
