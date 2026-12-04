'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { FEATURED_HOMEPAGE_WORK } from '@/data/works';
import { EASE_OUT_EXPO } from '@/lib/motion';
import type { FeaturedWorkItem } from '@/types';
import styles from './FeaturedWorkSection.module.css';

function BentoCardInner({ item }: { item: FeaturedWorkItem }) {
  return (
    <>
      <Image
        src={item.image}
        alt={item.imageAlt}
        fill
        sizes={
          item.span === 'wide'
            ? '(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 620px'
            : '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 410px'
        }
        className={styles.bentoImage}
      />
      <div className={styles.bentoScrim} aria-hidden="true" />

      <div className={styles.bentoTopRow}>
        <span className={styles.disciplinePill}>{item.disciplineTag}</span>

        <div className={styles.topRightGroup}>
          {item.verifiedMetric && (
            <span className={styles.metricBadge}>{item.verifiedMetric}</span>
          )}
          <span className={styles.cornerArrow} aria-hidden="true">
            <ArrowUpRight size={15} strokeWidth={2} className={styles.cornerArrowIcon} />
          </span>
        </div>
      </div>

      <div className={styles.bentoBottom}>
        <h3 className={styles.bentoTitle}>{item.title}</h3>
        <p className={styles.bentoSummary}>{item.summary}</p>
      </div>
    </>
  );
}

interface FeaturedWorkSectionProps {
  transparentSurface?: boolean;
}

export default function FeaturedWorkSection({
  transparentSurface = false,
}: FeaturedWorkSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="work"
      className={`${styles.section} ${transparentSurface ? styles.sectionTransparent : ''}`}
      aria-labelledby="selected-work-heading"
    >
      {!transparentSurface && <div className={styles.ambientGlow} aria-hidden="true" />}

      <div className={styles.container}>
        <motion.div
          className={styles.headerRow}
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
        >
          <div>
            <span className={styles.eyebrow}>SELECTED WORK</span>
            <h2 id="selected-work-heading" className={styles.heading}>
              Selected <span className={styles.headingSerif}>work</span>
            </h2>
          </div>

          <p className={styles.headerDescription}>
            A compact look across branding, UI/UX, web development, commercial video and digital
            growth campaigns.
          </p>
        </motion.div>

        {/* Compact Multi-Discipline Bento Grid */}
        <div className={styles.bentoGrid}>
          {FEATURED_HOMEPAGE_WORK.map((item, index) => {
            const tileClass = `${styles.bentoTile} ${
              item.span === 'wide' ? styles.tileWide : styles.tileCompact
            }`;

            return (
              <motion.div
                key={item.id}
                className={tileClass}
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.65,
                  delay: 0.05 + index * 0.06,
                  ease: EASE_OUT_EXPO,
                }}
              >
                {item.isExternal ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.bentoLink}
                    aria-label={`${item.title} (${item.disciplineTag}) — open live project`}
                  >
                    <BentoCardInner item={item} />
                  </a>
                ) : (
                  <Link
                    href={item.href}
                    className={styles.bentoLink}
                    aria-label={`${item.title} (${item.disciplineTag}) — view work`}
                  >
                    <BentoCardInner item={item} />
                  </Link>
                )}
              </motion.div>
            );
          })}
        </div>

        <motion.div
          className={styles.footerActionRow}
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, delay: 0.15, ease: EASE_OUT_EXPO }}
        >
          <Link href="/works" className={styles.viewMoreButton}>
            <span>View More</span>
            <span className={styles.viewMoreCircle} aria-hidden="true">
              <ArrowUpRight size={15} strokeWidth={2} className={styles.viewMoreArrow} />
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
