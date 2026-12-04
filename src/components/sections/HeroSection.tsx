'use client';

import React from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';
import { EASE_OUT_EXPO } from '@/lib/motion';
import styles from './HeroSection.module.css';

const HERO_DISCIPLINES = [
  'Branding',
  'Digital Marketing',
  'Web Development',
  'Video Production',
];

export default function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  const reveal = (delay = 0) =>
    prefersReducedMotion
      ? { initial: { opacity: 1, y: 0 }, animate: { opacity: 1, y: 0 } }
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.75, delay, ease: EASE_OUT_EXPO },
        };

  return (
    <section id="home" className={styles.heroSection} aria-labelledby="hero-heading">
      {/* Immersive Midnight-Navy Backdrop, Technical Grid & Electric-Blue Radial Light */}
      <div className={styles.backdrop} aria-hidden="true">
        <div className={styles.technicalGrid} />
        <motion.div
          className={styles.electricGlow}
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  opacity: [0.68, 0.92, 0.68],
                  scale: [1, 1.05, 1],
                }
          }
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div className={styles.secondaryGlow} />
        <div className={styles.vignette} />
      </div>

      {/* Minimal Technical Corner Ticks (Desktop) */}
      <div className={styles.cornerFrame} aria-hidden="true">
        <span className={`${styles.cornerTick} ${styles.cornerTopLeft}`} />
        <span className={`${styles.cornerTick} ${styles.cornerTopRight}`} />
        <span className={`${styles.cornerTick} ${styles.cornerBottomLeft}`} />
        <span className={`${styles.cornerTick} ${styles.cornerBottomRight}`} />
      </div>

      <div className={styles.container}>
        {/* Top Meta Bar: Subtle Editorial Pill & Studio Availability */}
        <motion.div className={styles.topMetaRow} {...reveal(0.05)}>
          <div className={styles.editorialLabelPill}>
            <Sparkles size={12} strokeWidth={1.75} className={styles.pillIcon} aria-hidden="true" />
            <span>Bespoke Digital Experiences</span>
          </div>

          <div className={styles.statusIndicator}>
            <span className={styles.statusDot} aria-hidden="true" />
            <span>
              CALICUT, IN &bull; {COMPANY_INFO.availability}
            </span>
          </div>
        </motion.div>

        {/* Main Editorial Centerpiece */}
        <div className={styles.heroCenterpiece}>
          <motion.div className={styles.eyebrowPill} {...reveal(0.1)}>
            <Sparkles size={12} strokeWidth={1.75} className={styles.pillIcon} aria-hidden="true" />
            <span>Digital Design &amp; Growth Studio</span>
          </motion.div>

          <motion.h1 id="hero-heading" className={styles.headline} {...reveal(0.18)}>
            <span className={styles.headlineSentence}>
              Ideas deserve more than{' '}
              <span className={styles.mutedEmphasis}>ordinary.</span>
            </span>
            <span className={styles.headlineSentence}>
              They deserve to become{' '}
              <span className={styles.serifHighlight}>extraordinary.</span>
            </span>
          </motion.h1>

          <motion.p className={styles.description} {...reveal(0.28)}>
            We bring strategy, design and technology together to build distinctive brands and
            digital experiences that move businesses forward.
          </motion.p>

          <motion.div className={styles.ctaGroup} {...reveal(0.36)}>
            <Link href="/contact" className={styles.primaryBtn}>
              <span>Start a Project</span>
              <ArrowUpRight size={17} strokeWidth={2} className={styles.btnArrow} aria-hidden="true" />
            </Link>

            <Link href="/works" className={styles.secondaryBtn}>
              <span>Explore Our Work</span>
            </Link>
          </motion.div>
        </div>

        {/* Bottom Discipline Strip */}
        <motion.div className={styles.bottomDisciplines} {...reveal(0.45)}>
          <span className={styles.bottomCaption}>CORE DISCIPLINES</span>
          <ul className={styles.disciplineList}>
            {HERO_DISCIPLINES.map((discipline) => (
              <li key={discipline} className={styles.disciplineItem}>
                {discipline}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
