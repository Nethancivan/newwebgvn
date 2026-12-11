import type { ReactNode } from 'react';
import { brandLogo, type EditorialMedia } from '@/content/media';

export function Arrow({ direction = 'diagonal' }: { direction?: 'diagonal' | 'down' | 'right' }) {
  const paths = {
    diagonal: 'M4 12 12 4M5 4h7v7',
    down: 'M8 2v12M3.5 9.5 8 14l4.5-4.5',
    right: 'M2 8h12M9.5 3.5 14 8l-4.5 4.5',
  };

  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden="true">
      <path d={paths[direction]} stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
    </svg>
  );
}

export function BrandLogo({ className, eager = false, alt = 'GOVIETNAMEZE' }: {
  className?: string;
  eager?: boolean;
  alt?: string;
}) {
  // The exact logo is distributed as a single lossless WebP.
  /* eslint-disable @next/next/no-img-element */
  return <img {...brandLogo} alt={alt} className={className} loading={eager ? 'eager' : 'lazy'} decoding="async" />;
  /* eslint-enable @next/next/no-img-element */
}

export function EditorialImage({ image, sizes, eager = false }: {
  image: EditorialMedia;
  sizes: string;
  eager?: boolean;
}) {
  // The supplied WebP derivatives are optimized ahead of time and can be served directly from any host.
  /* eslint-disable @next/next/no-img-element */
  return <img src={image.src} srcSet={image.srcSet} width={image.width} height={image.height} alt={image.alt}
    sizes={sizes} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async" />;
  /* eslint-enable @next/next/no-img-element */
}

export function SectionHeading({ id, eyebrow, children, description, reveal = false }: {
  id: string;
  eyebrow: string;
  children: ReactNode;
  description?: string;
  reveal?: boolean;
}) {
  return (
    <header className="section-heading editorial-grid">
      <p className="eyebrow" lang="en" data-reveal={reveal ? 'up' : undefined}>{eyebrow}</p>
      <h2 id={id} className="section-title" data-reveal={reveal ? 'up' : undefined} data-reveal-order={reveal ? 1 : undefined}>{children}</h2>
      {description && <p className="section-description" data-reveal={reveal ? 'up' : undefined} data-reveal-order={reveal ? 2 : undefined}>{description}</p>}
    </header>
  );
}
