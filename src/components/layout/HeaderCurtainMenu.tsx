'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';
import { NAV_ITEMS } from '@/data/navigation';
import { EASE_OUT_EXPO } from '@/lib/motion';
import styles from './Header.module.css';

interface HeaderCurtainMenuProps {
  isOpen: boolean;
  pathname: string;
  onClose: () => void;
}

export default function HeaderCurtainMenu({
  isOpen,
  pathname,
  onClose,
}: HeaderCurtainMenuProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="mobile-navigation-drawer"
          className={styles.mobileOverlay}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
        >
          <div className={styles.mobileHeader}>
            <Link
              href="/"
              className={styles.brandLink}
              aria-label={`${COMPANY_INFO.name} Home`}
              onClick={onClose}
            >
              <span className={styles.logoStack}>
                <span className={styles.logoWordmark}>
                  <span className={styles.logoAccent}>o</span>rigamie
                </span>
                <span className={styles.logoSublabel}>{COMPANY_INFO.subLabel}</span>
              </span>
            </Link>

            <button
              type="button"
              className={styles.menuButton}
              onClick={onClose}
              aria-label="Close navigation menu"
            >
              <X size={20} strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>

          <div className={styles.mobileBody}>
            <nav className={styles.mobileNav} aria-label="Mobile Primary Navigation">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  pathname === item.href ||
                  (item.href !== '/' && pathname.startsWith(`${item.href}/`));

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`${styles.mobileNavLink} ${
                      isActive ? styles.mobileNavLinkActive : ''
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={onClose}
                  >
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className={styles.mobileFooterAction}>
              <Link
                href="/contact"
                className={styles.mobileAuditButton}
                onClick={onClose}
              >
                Free Audit
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
