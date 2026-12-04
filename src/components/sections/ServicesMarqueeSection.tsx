'use client';

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import {
  motion,
  useMotionValue,
  useAnimationFrame,
  useInView,
  useReducedMotion,
} from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { MARQUEE_SERVICES } from '@/data/services';
import { ServiceIcon } from '@/components/shared/ServiceIcon';
import styles from './ServicesMarqueeSection.module.css';

const floatingIconVariant = {
  animate: (i: number) => ({
    y: [0, -10, 0],
    rotate: [-2, 2, -2],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: 'easeInOut' as const,
      delay: i * 0.2,
    },
  }),
};

export default function ServicesMarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [maxScroll, setMaxScroll] = useState(0);
  const x = useMotionValue(0);
  const directionRef = useRef<-1 | 1>(-1);
  const isDragging = useRef(false);
  const isHovered = useRef(false);
  const isInView = useInView(sectionRef, { margin: '200px' });
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const updateBounds = () => {
      if (!wrapperRef.current || !scrollRef.current) return;
      const availableOverflow = Math.max(
        0,
        scrollRef.current.scrollWidth - wrapperRef.current.clientWidth
      );
      setMaxScroll(availableOverflow);
      if (x.get() < -availableOverflow) {
        x.set(-availableOverflow);
      }
    };

    updateBounds();
    const timer = setTimeout(updateBounds, 150);
    window.addEventListener('resize', updateBounds);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', updateBounds);
    };
  }, [x]);

  useAnimationFrame((_, delta) => {
    if (
      prefersReducedMotion ||
      !isInView ||
      !maxScroll ||
      isDragging.current ||
      isHovered.current
    ) {
      return;
    }

    const step = 0.045 * delta * directionRef.current;
    const nextX = x.get() + step;

    if (nextX <= -maxScroll) {
      x.set(-maxScroll);
      directionRef.current = 1;
    } else if (nextX >= 0) {
      x.set(0);
      directionRef.current = -1;
    } else {
      x.set(nextX);
    }
  });

  return (
    <section id="services" ref={sectionRef} className={styles.aboutSection}>
      <div className={styles.aboutHeader}>
        <motion.h2
          className={styles.aboutTitle}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          What we craft, fold,
          <br />
          and ship for <span>#you.</span>
        </motion.h2>

        <motion.p
          className={styles.aboutDesc}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          A full spectrum of digital craft — from first sketch to live experience, plus cinematic
          post-production.
        </motion.p>
      </div>

      <div ref={wrapperRef} className={styles.marqueeWrapper}>
        <motion.div
          ref={scrollRef}
          className={styles.pillsSection}
          style={{ x }}
          drag="x"
          dragConstraints={{ left: -maxScroll, right: 0 }}
          dragElastic={0.04}
          onDragStart={() => {
            isDragging.current = true;
          }}
          onDragEnd={() => {
            isDragging.current = false;
          }}
          onMouseEnter={() => {
            isHovered.current = true;
          }}
          onMouseLeave={() => {
            isHovered.current = false;
          }}
          onPointerDown={() => {
            isDragging.current = true;
          }}
          onPointerUp={() => {
            isDragging.current = false;
          }}
        >
          {MARQUEE_SERVICES.map((service, index) => (
            <div key={service.id} className={styles.pillCard}>
              <motion.div
                className={styles.pillIconWrapper}
                custom={index}
                animate={prefersReducedMotion ? undefined : 'animate'}
                variants={floatingIconVariant}
              >
                <ServiceIcon iconKey={service.iconKey} size={48} strokeWidth={1.5} />
              </motion.div>
              <h3 className={styles.pillTitle}>
                {service.titleBlack} <span>{service.titleBlue}</span>
              </h3>
              <p className={styles.pillDesc}>{service.desc}</p>
              <Link
                href="/services"
                className={styles.pillButton}
                aria-label={`Explore ${service.titleBlack} ${service.titleBlue}`}
              >
                <ArrowDownRight size={20} aria-hidden="true" />
              </Link>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
