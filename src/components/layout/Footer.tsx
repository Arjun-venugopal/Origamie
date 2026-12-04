'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { COMPANY_INFO, SOCIAL_LINKS } from '@/data/company';
import {
  FOOTER_BOTTOM_LINKS,
  FOOTER_COMPANY_LINKS,
  FOOTER_SERVICE_LINKS,
} from '@/data/navigation';
import styles from './Footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <div className={styles.footerWrapper}>
      <footer id="contact" className={styles.gridFooter}>
        <div className={styles.footerInner}>
          <div className={styles.footerTopGrid}>
            {/* Column 1: Origamie Brand, Description & Social Pills */}
            <div className={styles.footerBrandColumn}>
              <Link href="/" className={styles.footerBrandLogoLink} aria-label="Origamie Home">
                <div className={styles.footerBrandTextStack}>
                  <span className={styles.footerBrandWordmark}>
                    <span className={styles.footerBrandAccent}>O</span>
                    {'rigamie'}
                  </span>
                  <span className={styles.footerBrandTag}>{COMPANY_INFO.subLabel}</span>
                </div>
              </Link>

              <p className={styles.footerTagline}>{COMPANY_INFO.tagline}</p>

              <div
                className={styles.footerSocialPills}
                aria-label="Origamie Social & Contact Channels"
              >
                {SOCIAL_LINKS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className={styles.footerSocialPill}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight size={13} className={styles.footerPillArrow} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            {/* Column 2: Services */}
            <nav className={styles.footerColumn} aria-label="Origamie Services">
              <h3 className={styles.footerColumnHeading}>Services</h3>
              <ul className={styles.footerLinkList}>
                {FOOTER_SERVICE_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className={styles.footerNavLink}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Column 3: Company */}
            <nav className={styles.footerColumn} aria-label="Origamie Company">
              <h3 className={styles.footerColumnHeading}>Company</h3>
              <ul className={styles.footerLinkList}>
                {FOOTER_COMPANY_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className={styles.footerNavLink}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Column 4: Studio & Direct Contact */}
            <div className={styles.footerColumn}>
              <h3 className={styles.footerColumnHeading}>Studio</h3>

              <div className={styles.footerContactGroups}>
                <div className={styles.footerContactGroup}>
                  <h4 className={styles.footerContactHeading}>Origamie Studio</h4>
                  <p className={styles.footerContactLine}>{COMPANY_INFO.location}</p>
                  <a href={COMPANY_INFO.phoneHref} className={styles.footerContactLink}>
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                </div>

                <div className={styles.footerContactGroup}>
                  <h4 className={styles.footerContactHeading}>WhatsApp</h4>
                  <a
                    href={COMPANY_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.footerContactLink}
                  >
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                </div>

                <div className={styles.footerContactGroup}>
                  <h4 className={styles.footerContactHeading}>Email</h4>
                  <a href={`mailto:${COMPANY_INFO.email}`} className={styles.footerContactLink}>
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.footerBottomRow}>
            <p className={styles.footerCopyright}>
              {`\u00A9 ${currentYear} ${COMPANY_INFO.name}. All rights reserved.`}
            </p>

            <div className={styles.footerBottomLinks}>
              {FOOTER_BOTTOM_LINKS.map((link) => (
                <Link key={link.label} href={link.href} className={styles.footerBottomLink}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
