'use client';

import { useEffect, useRef, useState } from 'react';
import type { Dictionary } from '@/content/i18n';
import { Arrow } from '@/components/ui/common';
import styles from './layout.module.css';

export function MobileMenu({ navigation, contactCta, labels }: {
  navigation: Dictionary['navigation'];
  contactCta: Dictionary['hero']['contactCta'];
  labels: Dictionary['labels']['menu'];
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const anchor = useRef<string | undefined>(undefined);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 960px)');
    function resize(event: MediaQueryListEvent) {
      if (event.matches && dialog.current?.open) dialog.current.close();
    }

    desktop.addEventListener('change', resize);
    return () => desktop.removeEventListener('change', resize);
  }, []);

  function openMenu() {
    dialog.current?.showModal();
    setOpen(true);
  }

  function closeMenu(href?: string) {
    anchor.current = href;
    dialog.current?.close();
  }

  function afterClose() {
    setOpen(false);
    if (anchor.current) {
      const destination = document.querySelector<HTMLElement>(anchor.current);
      destination?.focus({ preventScroll: true });
      anchor.current = undefined;
    } else {
      trigger.current?.focus();
    }
  }

  return (
    <div className={styles.mobileMenu}>
      <button ref={trigger} className={styles.menuToggle} type="button" aria-label={labels.open}
        aria-expanded={open} aria-controls="mobile-navigation" onClick={openMenu}>
        <span /><span />
      </button>
      <dialog ref={dialog} id="mobile-navigation" aria-label={labels.title} className={styles.dialog} onClose={afterClose}>
        <div className={`${styles.menuInner} container`}>
          <button className={styles.menuClose} type="button" onClick={() => closeMenu()} aria-label={labels.close}>×</button>
          <nav aria-label={labels.nav}>
            {navigation.map(({ href, label }) => (
              <a key={href} href={href} onClick={() => closeMenu(href)}>{label}<Arrow /></a>
            ))}
          </nav>
          <a className="button button-yellow" href={contactCta.href} onClick={() => closeMenu(contactCta.href)}>
            {contactCta.label} <Arrow />
          </a>
        </div>
      </dialog>
      <noscript><a className={styles.noScriptMenu} href="#footer-navigation">{labels.fallback}</a></noscript>
    </div>
  );
}
