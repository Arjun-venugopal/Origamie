'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';
import { NAV_ITEMS } from '@/data/navigation';
import HeaderCurtainMenu from './HeaderCurtainMenu';
import styles from './Header.module.css';

const SCROLL_THRESHOLD = 44;

export default function Header() {
  const pathname = usePathname() || '/';
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const syncScroll = () => {
      setIsScrolled(window.scrollY > SCROLL_THRESHOLD);
    };

    const frameId = window.requestAnimationFrame(syncScroll);
    window.addEventListener('scroll', syncScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', syncScroll);
    };
  }, [pathname]);

  const isSolid = isScrolled || menuOpen;

  return (
    <>
      <header
        className={`${styles.header} ${isSolid ? styles.headerSolid : styles.headerTransparent}`}
      >
        <div className={styles.inner}>
          <Link
            href="/"
            className={styles.brandLink}
            aria-label={`${COMPANY_INFO.name} Home`}
            onClick={() => setMenuOpen(false)}
          >
            <span className={styles.logoStack}>
              <span className={styles.logoWordmark}>
                <span className={styles.logoAccent}>O</span>rigamie
              </span>
              <span className={styles.logoSublabel}>{COMPANY_INFO.subLabel}</span>
            </span>
          </Link>

          <div className={styles.rightGroup}>
            <nav className={styles.nav} aria-label="Primary Navigation">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  pathname === item.href ||
                  (item.href !== '/' && pathname.startsWith(`${item.href}/`));

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className={styles.actions}>
              <Link
                href="/contact"
                className={styles.auditButton}
                onClick={() => setMenuOpen(false)}
              >
                Free Audit
              </Link>

              <button
                type="button"
                className={styles.menuButton}
                onClick={() => setMenuOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={menuOpen}
                aria-controls="mobile-navigation-drawer"
              >
                <Menu size={20} strokeWidth={1.8} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <HeaderCurtainMenu
        isOpen={menuOpen}
        pathname={pathname}
        onClose={() => setMenuOpen(false)}
      />
    </>
  );
}
