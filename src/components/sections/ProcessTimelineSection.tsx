'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { PROCESS_STEPS } from '@/data/process';
import { EASE_OUT_EXPO } from '@/lib/motion';
import styles from './ProcessTimelineSection.module.css';

export default function ProcessTimelineSection() {
  return (
    <section id="process" className={styles.processSection}>
      <div className={styles.ambientBlueGlow} aria-hidden="true" />

      <div className={styles.container}>
        <motion.div
          className={styles.headerRow}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
        >
          <h2 className={styles.heading}>
            How
            <br />
            we work
          </h2>

          <p className={styles.subtitle}>
            Five clear steps, with you reviewing at each stage.
            <br />
            No surprises on launch day.
          </p>
        </motion.div>

        <motion.div
          className={styles.timelineDivider}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.85, ease: EASE_OUT_EXPO }}
        />

        <div className={styles.stepsGrid}>
          {PROCESS_STEPS.map((step, index) => (
            <motion.div
              key={step.number}
              className={styles.stepItem}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                duration: 0.65,
                delay: 0.12 + index * 0.08,
                ease: EASE_OUT_EXPO,
              }}
            >
              <div className={styles.stepMarkerRow}>
                <Plus
                  size={18}
                  strokeWidth={1.35}
                  className={styles.stepPlusIcon}
                  aria-hidden="true"
                />
                <span className={styles.stepNumber}>{step.number}</span>
              </div>

              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepDescription}>{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
