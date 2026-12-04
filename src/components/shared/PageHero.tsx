'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { fadeUpVariant } from '@/lib/motion';
import styles from './PageHero.module.css';

interface PageHeroProps {
  breadcrumbLabel?: string;
  titlePrefix: React.ReactNode;
  titleHighlight: string;
  subtitle: string;
  compactSubtitleMargin?: boolean;
}

export default function PageHero({
  breadcrumbLabel,
  titlePrefix,
  titleHighlight,
  subtitle,
  compactSubtitleMargin = false,
}: PageHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const yPos = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const scrollHintOpacity = useTransform(scrollYProgress, [0, 0.2], [0.5, 0]);

  return (
    <div className={styles.heroWrapper} ref={containerRef}>
      <motion.section className={styles.heroContentMain} style={{ y: yPos, opacity, scale }}>
        {breadcrumbLabel && (
          <motion.nav
            aria-label="Breadcrumb"
            className={styles.breadcrumb}
            initial="hidden"
            animate="visible"
            variants={fadeUpVariant}
            custom={0}
          >
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>{breadcrumbLabel}</span>
          </motion.nav>
        )}

        <motion.h1
          className={styles.mainTitle}
          initial="hidden"
          animate="visible"
          variants={fadeUpVariant}
          custom={breadcrumbLabel ? 1 : 0}
        >
          {titlePrefix}
          <span className={styles.highlightWord}>{titleHighlight}</span>
        </motion.h1>

        <motion.p
          className={styles.mainSubtitle}
          initial="hidden"
          animate="visible"
          variants={fadeUpVariant}
          custom={breadcrumbLabel ? 2 : 1}
          style={compactSubtitleMargin ? { marginBottom: 0 } : undefined}
        >
          {subtitle}
        </motion.p>
      </motion.section>

      <motion.div
        className={styles.scrollIndicator}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ delay: 1, duration: 1 }}
        style={{ opacity: scrollHintOpacity }}
        aria-hidden="true"
      >
        <span className={styles.scrollText}>Scroll</span>
        <div className={styles.scrollLine} />
      </motion.div>
    </div>
  );
}
