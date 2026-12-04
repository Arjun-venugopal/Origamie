'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Sparkles, TrendingUp, Layers, Clock } from 'lucide-react';
import { WORK_CATEGORIES, WORK_PROJECTS } from '@/data/works';
import { EASE_OUT_EXPO } from '@/lib/motion';
import styles from '@/app/works/works.module.css';

export default function WorksShowcaseSection() {
  const [activeCategory, setActiveCategory] = useState('All Projects');

  const filteredWorks =
    activeCategory === 'All Projects'
      ? WORK_PROJECTS
      : WORK_PROJECTS.filter(
          (w) => w.category === activeCategory || w.tags?.includes(activeCategory)
        );

  return (
    <section className={styles.gridSection}>
      <div className={styles.gridSectionHeader}>
        <motion.div
          className={styles.worksHeaderBadge}
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Sparkles size={14} className={styles.badgeSparkleIcon} aria-hidden="true" />
          <span>AWARD-WINNING PORTFOLIO</span>
        </motion.div>

        <motion.p
          className={styles.sectionPreTitle}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
        >
          Selected Works
        </motion.p>
        <motion.h2
          className={styles.sectionTitle}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE_OUT_EXPO, delay: 0.1 }}
        >
          Featured <span>Case Studies</span>
        </motion.h2>

        <motion.div
          className={styles.categoryFiltersWrapper}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          role="group"
          aria-label="Filter projects by category"
        >
          {WORK_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              className={`${styles.filterBtn} ${
                activeCategory === category ? styles.filterBtnActive : ''
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </motion.div>
      </div>

      <motion.div className={styles.gridContainer} layout>
        <AnimatePresence mode="popLayout">
          {filteredWorks.map((work) => (
            <motion.a
              href={work.isComingSoon ? undefined : work.link}
              key={work.id}
              target={!work.isComingSoon && work.link.startsWith('http') ? '_blank' : undefined}
              rel={
                !work.isComingSoon && work.link.startsWith('http')
                  ? 'noopener noreferrer'
                  : undefined
              }
              onClick={(e) => {
                if (work.isComingSoon || !work.link || work.link === '#') {
                  e.preventDefault();
                }
              }}
              className={`${styles.worksCard} ${
                work.isComingSoon ? styles.worksCardComingSoon : ''
              }`}
              layout
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
              whileHover={work.isComingSoon ? { y: -4 } : { y: -8 }}
            >
              <div className={styles.worksImageContainer}>
                <Image
                  src={work.image}
                  alt={work.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className={styles.worksImage}
                  style={{ objectFit: 'cover' }}
                />
                <div className={styles.worksImageOverlay} />

                <div className={styles.worksTopBadges}>
                  <div className={styles.badgeGroupLeft}>
                    <span className={styles.worksCategoryBadge}>{work.category}</span>
                    {work.isComingSoon ? (
                      <span className={styles.worksComingSoonBadge}>Coming Soon</span>
                    ) : (
                      work.link.startsWith('http') && (
                        <span className={styles.worksLiveBadge}>
                          <span className={styles.liveDot} /> Live Site
                        </span>
                      )
                    )}
                  </div>
                  <span className={styles.worksYearBadge}>{work.year}</span>
                </div>

                {work.isComingSoon ? (
                  <div className={styles.worksComingSoonPill}>
                    <Clock size={16} className={styles.comingSoonIcon} aria-hidden="true" />
                    <div className={styles.comingSoonTextGroup}>
                      <span className={styles.comingSoonValue}>Coming Soon</span>
                      <span className={styles.comingSoonLabel}>Case Study In Development</span>
                    </div>
                  </div>
                ) : (
                  <div className={styles.worksMetricPill}>
                    <TrendingUp size={16} className={styles.metricIcon} aria-hidden="true" />
                    <div className={styles.metricTextGroup}>
                      <span className={styles.metricValue}>{work.metric}</span>
                      <span className={styles.metricLabel}>{work.metricLabel}</span>
                    </div>
                  </div>
                )}
              </div>

              <div className={styles.worksContent}>
                <div className={styles.worksDeliverableRow}>
                  <Layers size={14} className={styles.deliverableIcon} aria-hidden="true" />
                  <span>{work.deliverable}</span>
                  {work.isComingSoon && (
                    <span className={styles.comingSoonDeliverableTag}>• Coming Soon</span>
                  )}
                </div>

                <h3 className={styles.worksTitle}>
                  <span>{work.title}</span>
                  <div
                    className={`${styles.worksArrowCircle} ${
                      work.isComingSoon ? styles.arrowCircleSoon : ''
                    }`}
                  >
                    {work.isComingSoon ? (
                      <Clock className={styles.worksIcon} size={18} aria-hidden="true" />
                    ) : (
                      <ArrowUpRight className={styles.worksIcon} size={20} aria-hidden="true" />
                    )}
                  </div>
                </h3>
              </div>
            </motion.a>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
