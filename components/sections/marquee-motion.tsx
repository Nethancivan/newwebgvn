'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import styles from './clients-partners.module.css';

export function MarqueeMotion({ heading, pauseLabel, resumeLabel, children }: {
  heading: string;
  pauseLabel: string;
  resumeLabel: string;
  children: ReactNode;
}) {
  const band = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!band.current || !('IntersectionObserver' in window)) return;

    let inView = false;
    function updateVisibility() {
      setVisible(inView && !document.hidden);
    }

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      setReady(true);
      updateVisibility();
    });
    observer.observe(band.current);
    document.addEventListener('visibilitychange', updateVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', updateVisibility);
    };
  }, []);

  const action = paused ? resumeLabel : pauseLabel;

  return (
    <div className={styles.marquee} data-enhanced={ready || undefined} data-running={visible && !paused}>
      <div className={`container ${styles.controls}`}>
        <h3 id="partner-logo-title">{heading}</h3>
        {ready && (
          <button type="button" className={styles.pauseButton} title={action} aria-label={action} aria-controls="partner-logo-band"
            onClick={() => setPaused((previous) => !previous)}>
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" fill="currentColor">
              <path d={paused ? 'M6 3.5 14 9 6 14.5Z' : 'M5 3.5h2.5v11H5zm5.5 0H13v11h-2.5z'} />
            </svg>
          </button>
        )}
      </div>
      <div ref={band} className={styles.band} id="partner-logo-band" role="group" aria-labelledby="partner-logo-title">
        {children}
      </div>
    </div>
  );
}
