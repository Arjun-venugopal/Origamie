'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { COMPANY_VALUES } from '@/data/about';
import { fadeUpCardVariant, staggerContainerVariant, EASE_OUT_EXPO } from '@/lib/motion';
import { ValueIcon } from '@/components/shared/ServiceIcon';
import styles from '@/app/about/about.module.css';

export default function AboutValuesSection() {
  return (
    <section id="our-values" className={styles.valuesSection}>
      <div className={styles.valuesHeader}>
        <motion.p
          className={styles.storyPreTitle}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
        >
          Our Values
        </motion.p>
        <motion.h2
          className={styles.storyTitle}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE_OUT_EXPO, delay: 0.1 }}
        >
          What We <span>Stand For</span>
        </motion.h2>
      </div>

      <motion.div
        className={styles.valuesGrid}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={staggerContainerVariant}
      >
        {COMPANY_VALUES.map((value) => (
          <motion.div key={value.id} className={styles.valueCard} variants={fadeUpCardVariant}>
            <div className={styles.valueIconWrapper} aria-hidden="true">
              <ValueIcon iconKey={value.iconKey} size={32} strokeWidth={1.5} />
            </div>
            <h3 className={styles.valueTitle}>{value.title}</h3>
            <p className={styles.valueDesc}>{value.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
