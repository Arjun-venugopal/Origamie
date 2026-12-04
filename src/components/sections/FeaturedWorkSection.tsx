'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, TrendingUp } from 'lucide-react';
import { FEATURED_HOMEPAGE_WORK } from '@/data/works';
import { EASE_OUT_EXPO } from '@/lib/motion';
import styles from './FeaturedWorkSection.module.css';

export default function FeaturedWorkSection() {
  const [featuredItem, ...secondaryItems] = FEATURED_HOMEPAGE_WORK;

  return (
    <section id="work" className={styles.section} aria-labelledby="selected-work-heading">
      <div className={styles.ambientGlow} aria-hidden="true" />

      <div className={styles.container}>
        <motion.div
          className={styles.headerRow}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
        >
          <div>
            <span className={styles.eyebrow}>SELECTED WORK</span>
            <h2 id="selected-work-heading" className={styles.heading}>
              Work crafted for <span className={styles.headingSerif}>growth.</span>
            </h2>
          </div>

          <div className={styles.headerRight}>
            <p className={styles.headerDescription}>
              Real client platforms and studio craft combining sharp visual identity with
              conversion-focused digital engineering.
            </p>
            <Link href="/works" className={styles.allWorkLink}>
              <span>Explore All Work</span>
              <ArrowUpRight size={16} strokeWidth={2} className={styles.linkArrow} aria-hidden="true" />
            </Link>
          </div>
        </motion.div>

        {/* Primary Verified Live Case Study */}
        {featuredItem && (
          <motion.article
            className={styles.featuredCard}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
          >
            <div className={styles.featuredMedia}>
              <Image
                src={featuredItem.image}
                alt={featuredItem.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 660px"
                className={styles.cardImage}
              />
              <div className={styles.mediaScrim} />
            </div>

            <div className={styles.featuredBody}>
              <div>
                <div className={styles.metaTopRow}>
                  <span className={styles.categoryLabel}>{featuredItem.category}</span>
                  {featuredItem.year && (
                    <span className={styles.yearBadge}>{featuredItem.year}</span>
                  )}
                </div>

                <h3 className={styles.featuredTitle}>{featuredItem.title}</h3>
                <p className={styles.cardDescription}>{featuredItem.description}</p>

                {featuredItem.verifiedMetric && (
                  <div className={styles.metricBox}>
                    <TrendingUp size={18} className={styles.metricIcon} aria-hidden="true" />
                    <div className={styles.metricContent}>
                      <span className={styles.metricValue}>{featuredItem.verifiedMetric.value}</span>
                      <span className={styles.metricLabel}>{featuredItem.verifiedMetric.label}</span>
                    </div>
                  </div>
                )}

                <div className={styles.servicesTags}>
                  {featuredItem.services.map((service) => (
                    <span key={service} className={styles.serviceTag}>
                      {service}
                    </span>
                  ))}
                </div>
              </div>

              <div className={styles.cardActions}>
                <a
                  href={featuredItem.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.primaryActionBtn}
                >
                  <span>{featuredItem.ctaLabel}</span>
                  <ArrowUpRight size={16} strokeWidth={2} className={styles.btnArrow} aria-hidden="true" />
                </a>
                <Link href="/works" className={styles.secondaryActionLink}>
                  View Portfolio
                </Link>
              </div>
            </div>
          </motion.article>
        )}

        {/* Secondary Completed Studio Showcases */}
        <div className={styles.secondaryGrid}>
          {secondaryItems.map((project, index) => (
            <motion.article
              key={project.id}
              className={styles.secondaryCard}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: 0.08 + index * 0.1, ease: EASE_OUT_EXPO }}
            >
              <div className={styles.secondaryMedia}>
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className={styles.cardImage}
                />
                <div className={styles.mediaScrim} />
              </div>

              <div className={styles.secondaryBody}>
                <div>
                  <span className={styles.categoryLabel}>{project.category}</span>
                  <h3 className={styles.secondaryTitle}>{project.title}</h3>
                  <p className={styles.cardDescription}>{project.description}</p>

                  <div className={styles.servicesTags}>
                    {project.services.map((service) => (
                      <span key={service} className={styles.serviceTag}>
                        {service}
                      </span>
                    ))}
                  </div>
                </div>

                <Link href={project.href} className={styles.cardInlineLink}>
                  <span>{project.ctaLabel}</span>
                  <ArrowUpRight size={15} strokeWidth={2} className={styles.linkArrow} aria-hidden="true" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
