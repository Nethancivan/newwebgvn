import { about, approach, approachSteps, expertise, pillars, projects, works } from '@/content/site';
import { aboutMedia, projectMedia } from '@/content/media';
import { Arrow, EditorialImage, SectionHeading } from '@/components/ui/common';
import { ImageReveal } from '@/components/ui/image-reveal';
import styles from './editorial.module.css';

export function About() {
  return (
    <section id="about" className={`section-space ${styles.about}`} aria-labelledby="about-title" tabIndex={-1}>
      <div className="container">
        <SectionHeading id="about-title" eyebrow={about.eyebrow} description={about.description}>
          {about.heading.split(/(?<=\.) /u).map((line, index) => <span key={line}>{index > 0 && ' '}{line}</span>)}
        </SectionHeading>
        <div className={`${styles.aboutStory} editorial-grid`}>
          <figure className={styles.aboutImage} data-image-reveal>
            <EditorialImage image={aboutMedia} sizes="(max-width: 767px) 90vw, (max-width: 1199px) 62vw, 880px" />
          </figure>
          <p className={styles.statement}>{about.statement.split(/(?<=\.) /u).map((line, index) => (
            <span key={line}>{index > 0 && ' '}{line}</span>
          ))}</p>
        </div>
      </div>
    </section>
  );
}

export function Expertise() {
  return (
    <section id="expertise" className={`section-space ${styles.expertise}`} aria-labelledby="expertise-title" tabIndex={-1}>
      <div className="container">
        <SectionHeading id="expertise-title" eyebrow={expertise.eyebrow} description={expertise.description}>
          {expertise.heading}
        </SectionHeading>
        <div className={styles.pillars}>
          {pillars.map((pillar) => (
            <article key={pillar.id} className={`${styles.pillar} editorial-grid`} aria-labelledby={`pillar-${pillar.id}`}>
              <header className={styles.pillarIntro}>
                <p className="eyebrow" lang="en">{pillar.number} / {pillar.titleEn}</p>
                <h3 id={`pillar-${pillar.id}`}>{pillar.title}</h3>
                <p>{pillar.summary}</p>
              </header>
              <div className={styles.services}>
                {pillar.services.map((service) => (
                  <details id={service.id} key={service.id} className={styles.service}>
                    <summary>
                      <span className={styles.serviceNumber}>{service.number}</span>
                      <span className={styles.serviceTitle} lang={service.id === 'creative-art-direction' ? 'en' : undefined}>{service.title}</span>
                      <span className={styles.serviceToggle} aria-hidden="true" />
                    </summary>
                    <div className={styles.serviceBody}>
                      <p>{service.description}</p>
                      <p><strong>Đầu ra tham khảo</strong> {service.deliverables}</p>
                    </div>
                  </details>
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

export function SelectedWorks() {
  return (
    <section id="works" className={`section-space ${styles.works}`} aria-labelledby="works-title" tabIndex={-1}>
      <div className="container">
        <SectionHeading id="works-title" eyebrow={works.eyebrow} description={works.description}>{works.heading}</SectionHeading>
        <div className={styles.projects}>
          {projects.filter((project) => project.published).map((project) => (
            <article key={project.id} className={`${styles.project} editorial-grid`}>
              <figure className={styles.projectImage} data-image-reveal>
                <EditorialImage image={projectMedia[project.id]} sizes="(max-width: 767px) 90vw, (max-width: 1199px) 58vw, 880px" />
              </figure>
              <div className={styles.projectText}>
                <p className={styles.projectYear}>{project.year}</p>
                <h3>{project.title}</h3>
                <p className={styles.projectRole}>{project.role}</p>
                <p>{project.summary}</p>
                {project.url && <a className="text-link" href={project.url}>Xem dự án <Arrow /></a>}
              </div>
            </article>
          ))}
        </div>
      </div>
      <ImageReveal />
    </section>
  );
}

export function Approach() {
  return (
    <section id="approach" className="section-space" aria-labelledby="approach-title" tabIndex={-1}>
      <div className="container">
        <SectionHeading id="approach-title" eyebrow={approach.eyebrow} description={approach.description}>{approach.heading}</SectionHeading>
        <ol className={styles.steps}>
          {approachSteps.map((step) => (
            <li key={step.number} className={styles.step}>
              <span className={styles.stepNumber} aria-hidden="true">{step.number}</span>
              <p lang="en" className="eyebrow">{step.titleEn}</p>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
