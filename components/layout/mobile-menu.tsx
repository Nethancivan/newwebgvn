'use client';

import { useEffect, useRef, useState } from 'react';
import { hero, navigation } from '@/content/site';
import { Arrow } from '@/components/ui/common';
import styles from './layout.module.css';

export function MobileMenu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const anchor = useRef<string | undefined>(undefined);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 768px)');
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
      <button ref={trigger} className={styles.menuToggle} type="button" aria-label="Mở menu"
        aria-expanded={open} aria-controls="mobile-navigation" onClick={openMenu}>
        <span /><span />
      </button>
      <dialog ref={dialog} id="mobile-navigation" aria-label="Menu chính" className={styles.dialog} onClose={afterClose}>
        <div className={`${styles.menuInner} container`}>
          <button className={styles.menuClose} type="button" onClick={() => closeMenu()} aria-label="Đóng menu">×</button>
          <nav aria-label="Điều hướng trên thiết bị di động">
            {navigation.map(({ href, label }) => (
              <a key={href} href={href} lang="en" onClick={() => closeMenu(href)}>{label}<Arrow /></a>
            ))}
          </nav>
          <a className="button button-yellow" href={hero.contactCta.href} onClick={() => closeMenu(hero.contactCta.href)}>
            {hero.contactCta.label} <Arrow />
          </a>
        </div>
      </dialog>
      <noscript><a className={styles.noScriptMenu} href="#footer-navigation">Điều hướng ↓</a></noscript>
    </div>
  );
}
