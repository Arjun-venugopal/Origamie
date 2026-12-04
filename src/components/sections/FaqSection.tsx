'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, ArrowUpRight } from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';
import { FAQ_ITEMS } from '@/data/faq';
import styles from './FaqSection.module.css';

const FAQ_WHATSAPP_URL = COMPANY_INFO.buildWhatsAppUrl(
  'Hi Origamie! I have a question about your services.'
);

interface FaqSectionProps {
  transparentSurface?: boolean;
}

export default function FaqSection({ transparentSurface = false }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      className={`${styles.faqSection} ${transparentSurface ? styles.faqSectionTransparent : ''}`}
    >
      {!transparentSurface && <div className={styles.topRightAmbientGlow} aria-hidden="true" />}
      <div className={styles.faqContainer}>
        <div className={styles.faqLeft}>
          <div className={styles.faqPreTitle}>Frequently Asked Questions</div>
          <h2 className={styles.faqTitle}>
            Answers before <br />
            <span>you ask.</span>
          </h2>
          <p className={styles.faqSubtitle}>
            Everything founders, marketing leads, and businesses want to know about scaling with
            Origamie.
          </p>

          <div className={styles.faqDirectHelp}>
            <span className={styles.helpHeading}>Have a custom question?</span>
            <p className={styles.helpDesc}>
              Chat with our team directly for transparent advice and strategy guidance.
            </p>
            <a
              href={FAQ_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.helpActionBtn}
            >
              <span>Chat on WhatsApp</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className={styles.faqRight}>
          {FAQ_ITEMS.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div key={index} className={styles.faqItem}>
                <button
                  type="button"
                  className={styles.faqQuestionBtn}
                  onClick={() => toggleFaq(index)}
                  aria-expanded={isOpen}
                >
                  <span className={styles.faqQuestionText}>{faq.question}</span>
                  <motion.span
                    className={styles.faqIconWrapper}
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                    aria-hidden="true"
                  >
                    <Plus size={24} strokeWidth={1.5} />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
                      className={styles.faqAnswerContainer}
                    >
                      <p className={styles.faqAnswerText}>{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
