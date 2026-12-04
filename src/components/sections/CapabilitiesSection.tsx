'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, ArrowRight } from 'lucide-react';
import { CAPABILITY_DISCIPLINES } from '@/data/services';
import { EASE_OUT_EXPO } from '@/lib/motion';
import type { DisciplineTheme } from '@/types';
import styles from './CapabilitiesSection.module.css';

const THEME_CLASS_MAP: Record<DisciplineTheme, string> = {
  'royal-blue': styles.themeRoyalBlue,
  'dark-blue': styles.themeDarkBlue,
  'light-lavender': styles.themeLightLavender,
  periwinkle: styles.themePeriwinkle,
};

interface CapabilitiesSectionProps {
  theme?: 'dark' | 'light';
  roundedTop?: boolean;
}

export default function CapabilitiesSection({
  theme = 'dark',
  roundedTop = false,
}: CapabilitiesSectionProps) {
  const [activeId, setActiveId] = useState<string>('01');
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  const handleActivate = (id: string) => {
    if (activeId !== id) {
      setActiveId(id);
    }
  };

  const handleCardKeyDown = (
    e: React.KeyboardEvent<HTMLElement>,
    index: number,
    id: string,
    isActive: boolean
  ) => {
    const total = CAPABILITY_DISCIPLINES.length;

    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIndex = (index + 1) % total;
      setActiveId(CAPABILITY_DISCIPLINES[nextIndex].id);
      cardRefs.current[nextIndex]?.focus();
      return;
    }

    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      const prevIndex = (index - 1 + total) % total;
      setActiveId(CAPABILITY_DISCIPLINES[prevIndex].id);
      cardRefs.current[prevIndex]?.focus();
      return;
    }

    if (!isActive && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      handleActivate(id);
    }
  };

  return (
    <section
      id="capabilities"
      className={`${styles.section} ${theme === 'light' ? styles.sectionLight : ''} ${roundedTop ? styles.sectionRoundedTop : ''
        }`}
    >
      <div className={styles.container}>
        <motion.div
          className={styles.headerRow}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
        >
          <h2 className={styles.mainHeading}>
            <span className={styles.headingThin}>What </span>
            <span className={styles.headingSerif}>we do</span>
          </h2>

          <p className={styles.headerDescription}>
            Four disciplines under one roof, so your strategy stays consistent from logo to launch.
          </p>
        </motion.div>

        <motion.div
          className={styles.cardsRow}
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, delay: 0.1, ease: EASE_OUT_EXPO }}
        >
          {CAPABILITY_DISCIPLINES.map((item, index) => {
            const isActive = activeId === item.id;
            const themeClass = THEME_CLASS_MAP[item.theme];

            return (
              <article
                key={item.id}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                onClick={() => handleActivate(item.id)}
                onKeyDown={(e) => handleCardKeyDown(e, index, item.id, isActive)}
                role={!isActive ? 'button' : 'region'}
                tabIndex={0}
                aria-expanded={!isActive ? false : undefined}
                aria-label={`${item.id} ${item.title}`}
                className={`${styles.card} ${themeClass} ${isActive ? styles.cardExpanded : styles.cardCollapsed
                  }`}
              >
                <AnimatePresence initial={false} mode="wait">
                  {isActive ? (
                    <motion.div
                      key={`expanded-${item.id}`}
                      className={styles.expandedLayout}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        transition: {
                          duration: 0.34,
                          delay: 0.06,
                          ease: EASE_OUT_EXPO,
                        },
                      }}
                      exit={{
                        opacity: 0,
                        transition: { duration: 0.1, ease: 'easeOut' },
                      }}
                    >
                      <div className={styles.expandedLeft}>
                        <div className={styles.expandedTop}>
                          <span className={styles.cardNumber}>{item.id}</span>
                          <h3 className={styles.cardTitleExpanded}>{item.title}</h3>
                          <p className={styles.cardDescription}>{item.description}</p>

                          <div className={styles.tagsWrap}>
                            {item.tags.map((tag) => (
                              <span
                                key={tag}
                                className={`${styles.outlineTag} ${item.isLight ? styles.outlineTagDark : styles.outlineTagLight
                                  }`}
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        <Link
                          href={item.href}
                          className={styles.exploreLink}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <span className={styles.exploreText}>{item.exploreLabel}</span>
                          <ArrowRight size={15} strokeWidth={1.75} className={styles.exploreArrow} />
                        </Link>
                      </div>

                      <div
                        className={`${styles.expandedMedia} ${item.isLight ? styles.mediaFrameLightCard : styles.mediaFrameDarkCard
                          }`}
                      >
                        <Image
                          src={item.image}
                          alt={item.imageAlt}
                          fill
                          sizes="(max-width: 680px) 100vw, (max-width: 1024px) 48vw, 340px"
                          className={styles.mediaImg}
                          style={{ objectPosition: item.imagePosition ?? 'center center' }}
                          priority
                        />
                        <div className={styles.mediaGradient} />
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key={`collapsed-${item.id}`}
                      className={styles.collapsedLayout}
                      initial={{ opacity: 0 }}
                      animate={{
                        opacity: 1,
                        transition: {
                          duration: 0.28,
                          ease: EASE_OUT_EXPO,
                        },
                      }}
                      exit={{
                        opacity: 0,
                        transition: { duration: 0.1, ease: 'easeOut' },
                      }}
                    >
                      <div className={styles.collapsedTop}>
                        <span className={styles.cardNumber}>{item.id}</span>
                        <h3 className={styles.cardTitleCollapsed}>{item.title}</h3>
                      </div>

                      <div
                        className={`${styles.collapsedMedia} ${item.isLight ? styles.mediaFrameLightCard : styles.mediaFrameDarkCard
                          }`}
                      >
                        <Image
                          src={item.image}
                          alt={item.imageAlt}
                          fill
                          sizes="(max-width: 680px) 104px, (max-width: 1024px) 132px, 200px"
                          className={styles.mediaImg}
                          style={{
                            objectPosition:
                              item.collapsedImagePosition ?? item.imagePosition ?? 'center center',
                          }}
                          priority
                        />
                        <div className={styles.mediaGradientCollapsed} />

                        <button
                          type="button"
                          className={`${styles.plusButton} ${item.isLight ? styles.plusButtonLightCard : ''
                            }`}
                          aria-label={`Explore ${item.title}`}
                          aria-expanded={false}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleActivate(item.id);
                          }}
                        >
                          <Plus size={17} strokeWidth={2} className={styles.plusIcon} />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
