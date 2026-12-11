'use client';

import { useEffect } from 'react';

export function ImageReveal() {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        if (!reducedMotion.matches) {
          target.animate([
            { clipPath: 'inset(0 0 7% 0)', opacity: 0.86 },
            { clipPath: 'inset(0 0 0 0)', opacity: 1 },
          ], { duration: 430, easing: 'cubic-bezier(.2,.65,.2,1)' });
        }
        observer.unobserve(target);
      }
    }, { threshold: 0.14 });

    document.querySelectorAll('[data-image-reveal]').forEach((image) => observer.observe(image));
    return () => observer.disconnect();
  }, []);

  return null;
}
