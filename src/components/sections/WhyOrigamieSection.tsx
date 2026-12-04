'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import FloatingCrane from '@/components/shared/FloatingCrane';
import { EASE_OUT_EXPO } from '@/lib/motion';
import styles from './WhyOrigamieSection.module.css';

const STRATEGY_PILLARS = ['Audience Research', 'Positioning', 'Measurable KPIs'];

export default function WhyOrigamieSection() {
  const prefersReducedMotion = useReducedMotion();

  const cardReveal = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: '-70px' },
        transition: { duration: 0.72, delay, ease: EASE_OUT_EXPO },
      };

  return (
    <section id="about" className={styles.visionSection} aria-labelledby="why-origamie-heading">
      <div className={styles.ambientTopGlow} aria-hidden="true" />

      <div className={styles.visionContainer}>
        {/* Split Editorial Header matching Origamie Design Language */}
        <motion.div className={styles.visionHeader} {...cardReveal(0)}>
          <div className={styles.headerLeft}>
            <div className={styles.visionPreTitle}>
              WHY TEAMS PICK <span>ORIGAMIE</span>
            </div>

            <h2 id="why-origamie-heading" className={styles.visionTitle}>
              Design that
              <br />
              <span className={styles.titleSerifAccent}>Pays for itself.</span>
            </h2>
          </div>

          <p className={styles.visionSubtitle}>
            Pretty isn&apos;t a strategy. We pair editorial design with conversion science so every
            scroll, click and form moves the revenue needle.
          </p>
        </motion.div>

        {/* Precision 12-Column Editorial Bento Grid */}
        <div className={styles.visionGrid}>
          {/* Card 01: Left Tall Featured Royal Blue Card */}
          <motion.article
            className={`${styles.visionCard} ${styles.cardLeft}`}
            {...cardReveal(0.06)}
          >
            <Image
              src="/images/editorial/hand.jpg"
              alt="Origamie conversion-focused craftsmanship visual"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className={styles.cardImageMuted}
            />
            <div className={styles.cardLeftScrim} aria-hidden="true" />

            <div className={styles.cardTopMeta}>
              <span className={styles.indexLabelLight}>01</span>
              <span className={styles.badgePillLight}>Conversion Architecture</span>
            </div>

            <div className={styles.cardLeftContent}>
              <h3 className={styles.cardLeftTopTitle}>
                Conversion-
                <br />
                first design
              </h3>

              <div className={styles.cardRuleLight} aria-hidden="true" />

              <p className={styles.cardLeftBottomDesc}>
                Every page is wireframed against a clear KPI — qualified leads, signups, sales —
                then crafted with editorial precision so your site looks memorable and outperforms.
              </p>
            </div>
          </motion.article>

          {/* Card 02: Middle Top Dark Midnight Promise Card */}
          <motion.article
            className={`${styles.visionCard} ${styles.cardTopMiddle}`}
            {...cardReveal(0.12)}
          >
            <Image
              src="/images/editorial/runner.jpg"
              alt="Focused motion representing performance accountability"
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className={styles.cardImageDarkSubtle}
            />
            <div className={styles.cardDarkScrim} aria-hidden="true" />
            <div className={styles.cardBlueCornerGlow} aria-hidden="true" />

            <div className={styles.cardTopMeta}>
              <span className={styles.indexLabelLight}>02</span>
              <span className={styles.cardTagLabelLight}>OUR PROMISE</span>
            </div>

            <h3 className={styles.cardTitlePromise}>
              A site that <span className={styles.promiseSerif}>earns</span> its budget — or we
              keep iterating until it does.
            </h3>
          </motion.article>

          {/* Card 03: Top-Right Crisp Lavender Action Card */}
          <motion.article
            className={`${styles.visionCard} ${styles.cardTopRight}`}
            {...cardReveal(0.18)}
          >
            <FloatingCrane style={{ top: '12%', left: '10%' }} delay={0} scale={0.42} />
            <FloatingCrane style={{ top: '10%', right: '10%' }} delay={1.1} scale={0.54} />
            <FloatingCrane style={{ bottom: '12%', left: '14%' }} delay={1.9} scale={0.44} />
            <FloatingCrane style={{ bottom: '10%', right: '14%' }} delay={0.7} scale={0.38} />

            <div className={styles.actionInner}>
              <span className={styles.actionEyebrow}>START WITH CLARITY</span>

              <Link href="/contact" className={styles.enquireBtn}>
                <span>Enquire Now</span>
                <ArrowUpRight size={17} strokeWidth={2} className={styles.btnArrow} aria-hidden="true" />
              </Link>

              <span className={styles.enquireSub}>
                24h reply &bull; Fixed quote &bull; No pressure
              </span>
            </div>
          </motion.article>

          {/* Card 04: Bottom Wide Architectural Split Card */}
          <motion.article
            className={`${styles.visionCard} ${styles.cardBottomWide}`}
            {...cardReveal(0.24)}
          >
            <div className={styles.strategyTextPane}>
              <div className={styles.cardTopMeta}>
                <span className={styles.indexLabelBlue}>03</span>
                <span className={styles.cardTagLabelDark}>STRATEGY THAT SHIPS</span>
              </div>

              <h3 className={styles.cardTitleStrategy}>
                Audience research, positioning and a measurable goal — before a single pixel.
              </h3>

              <div className={styles.strategyTags}>
                {STRATEGY_PILLARS.map((pillar) => (
                  <span key={pillar} className={styles.strategyTag}>
                    {pillar}
                  </span>
                ))}
              </div>
            </div>

            <div className={styles.strategyMediaPane}>
              <Image
                src="/images/editorial/people.jpg"
                alt="Audience movement and brand positioning strategy"
                fill
                sizes="(max-width: 1024px) 100vw, 320px"
                className={styles.strategyMediaImg}
              />
              <div className={styles.strategyMediaOverlay} aria-hidden="true" />
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
