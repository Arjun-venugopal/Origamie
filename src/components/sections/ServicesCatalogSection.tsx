'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SPECIALIST_SERVICES } from '@/data/services';
import { EASE_OUT_EXPO } from '@/lib/motion';
import styles from '@/app/services/services.module.css';

export default function ServicesCatalogSection() {
  return (
    <section id="specialist-services" className={styles.section}>
      <div className={styles.ambientGlow} aria-hidden="true" />

      <div className={styles.container}>
        <motion.div
          className={styles.headerRow}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
        >
          <h2 className={styles.mainHeading}>
            <span className={styles.headingSans}>Specialist </span>
            <span className={styles.headingSerif}>services</span>
          </h2>

          <p className={styles.headerDescription}>
            Focused digital services designed to build your brand, strengthen your online presence
            and accelerate growth.
          </p>
        </motion.div>

        <div className={styles.cardsContainer}>
          {SPECIALIST_SERVICES.map((service, index) => (
            <motion.div
              key={service.number}
              className={styles.cardItem}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.65,
                delay: 0.08 + index * 0.08,
                ease: EASE_OUT_EXPO,
              }}
            >
              <Link href={service.href} className={styles.cardLink}>
                <div className={styles.cardTop}>
                  <span className={styles.cardNumber}>{service.number}</span>

                  <h3 className={styles.cardTitle}>
                    {service.titleLines.map((line, lineIndex) => (
                      <span key={line} className={styles.highlightLineWrapper}>
                        <motion.span
                          className={styles.highlightBg}
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true, margin: '-60px' }}
                          transition={{
                            duration: 0.5,
                            delay: 0.14 + index * 0.08 + lineIndex * 0.06,
                            ease: EASE_OUT_EXPO,
                          }}
                          aria-hidden="true"
                        />
                        <span className={styles.highlightText}>{line}</span>
                      </span>
                    ))}
                  </h3>

                  <p className={styles.cardDescription}>{service.description}</p>
                </div>

                <div className={styles.cardFooter}>
                  <span className={styles.exploreLabel}>Explore</span>
                  <span className={styles.arrowCircle} aria-hidden="true">
                    <ArrowUpRight size={17} strokeWidth={1.9} className={styles.arrowIcon} />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
