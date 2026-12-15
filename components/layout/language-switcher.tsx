'use client';

import { useSyncExternalStore } from 'react';
import { localePaths, type Locale } from '@/content/site-url';
import styles from './layout.module.css';

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
}

function getAnchor() {
  const hash = window.location.hash;
  return document.getElementById(hash.slice(1)) ? hash : '';
}

export function LanguageSwitcher({ locale, label, vietnamese, english }: {
  locale: Locale;
  label: string;
  vietnamese: string;
  english: string;
}) {
  const anchor = useSyncExternalStore(subscribe, getAnchor, () => '');

  return (
    <nav aria-label={label} className={styles.language}>
      <a href={localePaths.vi + anchor} hrefLang="vi" aria-label={vietnamese} aria-current={locale === 'vi' ? 'page' : undefined}>VIE</a>
      <span aria-hidden="true">–</span>
      <a href={localePaths.en + anchor} hrefLang="en" aria-label={english} aria-current={locale === 'en' ? 'page' : undefined}>ENG</a>
    </nav>
  );
}
