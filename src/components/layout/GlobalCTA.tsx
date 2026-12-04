'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';
import { EASE_OUT_EXPO } from '@/lib/motion';
import styles from './GlobalCTA.module.css';

const AUDIT_WHATSAPP_URL = COMPANY_INFO.buildWhatsAppUrl(
  "Hi Origamie! I'd like to get a free audit of my brand, website and marketing."
);

export default function GlobalCTA() {
  return (
    <section className={styles.ctaSection} aria-labelledby="global-cta-heading">
      {/* Subtle Animated Atmospheric Blue Glow */}
      <motion.div
        className={styles.ambientGlow}
        aria-hidden="true"
        animate={{
          opacity: [0.42, 0.62, 0.42],
          scale: [1, 1.06, 1],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Translucent Vertical Architectural Divider (~60% width) */}
      <motion.div
        className={styles.verticalGridLine}
        aria-hidden="true"
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 1, ease: EASE_OUT_EXPO }}
      />

      {/* Upper Area: Main Editorial Heading */}
      <div className={styles.upperContainer}>
        <motion.h2
          id="global-cta-heading"
          className={styles.heading}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
        >
          <span className={styles.headingSans}>Let&apos;s build something</span>
          <span className={styles.headingSerif}>worth talking about.</span>
        </motion.h2>
      </div>

      {/* Full-Width Translucent Horizontal Divider */}
      <motion.div
        className={styles.horizontalDivider}
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.9, delay: 0.1, ease: EASE_OUT_EXPO }}
      />

      {/* Lower Area: Supporting Copy + Two Action Pills */}
      <div className={styles.lowerContainer}>
        <motion.p
          className={styles.supportingText}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.7, delay: 0.15, ease: EASE_OUT_EXPO }}
        >
          Get a free audit of your brand, website and marketing.
          <br />
          We&apos;ll show you what&apos;s working, and what to fix first.
        </motion.p>

        <motion.div
          className={styles.ctaButtons}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.7, delay: 0.22, ease: EASE_OUT_EXPO }}
        >
          <a
            href={AUDIT_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.primaryCtaBtn}
          >
            <span>Get a free audit</span>
            <span className={styles.primaryCtaCircle} aria-hidden="true">
              <ArrowRight size={15} strokeWidth={1.85} className={styles.primaryCtaArrow} />
            </span>
          </a>

          <Link href="/contact" className={styles.secondaryCtaBtn}>
            Contact us
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
