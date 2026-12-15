'use client';

import { useEffect } from 'react';

export function SectionMotion() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || typeof Element.prototype.animate !== 'function') return;

    const style = getComputedStyle(document.documentElement);
    const easing = style.getPropertyValue('--motion-ease').trim();
    const distance = style.getPropertyValue('--reveal-distance').trim();
    const duration = Number.parseFloat(style.getPropertyValue('--motion-normal'));
    const imageDuration = Number.parseFloat(style.getPropertyValue('--motion-slow'));
    const stagger = Number.parseFloat(style.getPropertyValue('--stagger-delay'));
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches) return;

    const animations = new Set<Animation>();
    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting || !(target instanceof HTMLElement)) continue;

        observer.unobserve(target);
        if (reducedMotion.matches) continue;

        const image = target.dataset.reveal === 'image';
        const delay = Math.min(3, Number(target.dataset.revealOrder) || 0) * stagger;
        const animation = target.animate(image ? [
          { clipPath: 'inset(0 0 6% 0)', opacity: .88 },
          { clipPath: 'inset(0)', opacity: 1 },
        ] : [
          { opacity: .84, transform: `translateY(${distance})` },
          { opacity: 1, transform: 'none' },
        ], { duration: image || target.dataset.reveal === 'profile' ? imageDuration : duration, delay, easing });

        animations.add(animation);
        animation.finished.then(() => animations.delete(animation), () => animations.delete(animation));
      }
    }, { threshold: .12 });

    function stopMotion() {
      if (!reducedMotion.matches) return;
      observer.disconnect();
      for (const animation of animations) animation.cancel();
    }

    document.querySelectorAll('[data-reveal]').forEach((target) => observer.observe(target));
    reducedMotion.addEventListener('change', stopMotion);
    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener('change', stopMotion);
      for (const animation of animations) animation.cancel();
    };
  }, []);

  return null;
}
