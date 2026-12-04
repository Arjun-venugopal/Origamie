'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Phone,
  User,
  MessageSquare,
  Sparkles,
  ArrowUpRight,
  Check,
  Clock,
} from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';
import { CONTACT_PROJECT_TYPES } from '@/data/services';
import { EASE_OUT_EXPO } from '@/lib/motion';
import styles from '@/app/contact/contact.module.css';

const CONTACT_FADE_UP = {
  hidden: { opacity: 0, y: 30, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: EASE_OUT_EXPO },
  },
};

export default function ContactSection() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [selectedTypes, setSelectedTypes] = useState<string[]>(['Website Design']);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: '',
  });

  const toggleProjectType = (type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    const servicesText = selectedTypes.length > 0 ? selectedTypes.join(', ') : 'General Inquiry';
    const fullName = `${formData.firstName} ${formData.lastName}`.trim();

    const rawMessage = `Hello Origamie! 👋\n\n*Name:* ${fullName}\n*Email:* ${formData.email}\n*Interested In:* ${servicesText}\n*Message:* ${formData.message}`;
    const whatsappUrl = COMPANY_INFO.buildWhatsAppUrl(rawMessage);

    setTimeout(() => {
      setStatus('success');
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      setTimeout(() => setStatus('idle'), 3500);
    }, 600);
  };

  return (
    <section className={styles.contactSection}>
      <div className={styles.contactContainer}>
        <div className={styles.contactInfo}>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={CONTACT_FADE_UP}
          >
            <div className={styles.availabilityBadge}>
              <span className={styles.badgePulseDot} />
              <span>{COMPANY_INFO.availability}</span>
            </div>

            <p className={styles.sectionPreTitle}>Get In Touch</p>
            <h2 className={styles.sectionTitle}>
              Let&apos;s build something <span>extraordinary</span>
            </h2>
            <p className={styles.sectionSubDesc}>
              Have a project in mind or want to explore ideas? We reply to every message instantly
              via WhatsApp or within 24 hours via email.
            </p>

            <div className={styles.contactCardsWrapper}>
              <motion.a
                href={`mailto:${COMPANY_INFO.email}`}
                className={styles.contactCard}
                whileHover={{ y: -4, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className={styles.contactCardIcon} aria-hidden="true">
                  <Mail size={22} />
                </div>
                <div className={styles.contactCardBody}>
                  <span className={styles.contactCardLabel}>Email Us Directly</span>
                  <span className={styles.contactCardValue}>{COMPANY_INFO.email}</span>
                </div>
                <div className={styles.contactCardAction} aria-hidden="true">
                  <ArrowUpRight size={18} />
                </div>
              </motion.a>

              <motion.a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.contactCard}
                whileHover={{ y: -4, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className={styles.contactCardIcon} aria-hidden="true">
                  <Phone size={22} />
                </div>
                <div className={styles.contactCardBody}>
                  <span className={styles.contactCardLabel}>Chat on WhatsApp</span>
                  <span className={styles.contactCardValue}>{COMPANY_INFO.phoneDisplay}</span>
                </div>
                <div className={styles.contactCardAction} aria-hidden="true">
                  <ArrowUpRight size={18} />
                </div>
              </motion.a>
            </div>

            <div className={styles.studioPromiseBox}>
              <div className={styles.promiseItem}>
                <Clock size={16} className={styles.promiseIcon} aria-hidden="true" />
                <span>Instant WhatsApp Connect</span>
              </div>
              <div className={styles.promiseItem}>
                <Sparkles size={16} className={styles.promiseIcon} aria-hidden="true" />
                <span>Founder-Led Strategy</span>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          className={styles.contactFormWrapper}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={CONTACT_FADE_UP}
        >
          <div className={styles.formHeader}>
            <div className={styles.formTag}>
              <Sparkles size={14} aria-hidden="true" />
              <span>DIRECT WHATSAPP INQUIRY</span>
            </div>
            <h3>Start a Conversation</h3>
            <p>Fill out the form below to send a direct WhatsApp message to our team.</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className={styles.formTypeSection}>
              <span className={styles.formTypeSectionLabel}>I&apos;m interested in:</span>
              <div className={styles.typeChipsWrapper}>
                {CONTACT_PROJECT_TYPES.map((type) => {
                  const isSelected = selectedTypes.includes(type);
                  return (
                    <button
                      type="button"
                      key={type}
                      className={`${styles.typeChip} ${isSelected ? styles.typeChipActive : ''}`}
                      onClick={() => toggleProjectType(type)}
                      aria-pressed={isSelected}
                    >
                      {isSelected && <Check size={14} aria-hidden="true" />}
                      <span>{type}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <User className={styles.inputIcon} size={20} aria-hidden="true" />
                <input
                  type="text"
                  id="firstName"
                  required
                  className={styles.formInput}
                  placeholder=" "
                  value={formData.firstName}
                  onChange={handleChange}
                />
                <label htmlFor="firstName" className={styles.formLabel}>
                  First Name
                </label>
              </div>

              <div className={styles.formGroup}>
                <User className={styles.inputIcon} size={20} aria-hidden="true" />
                <input
                  type="text"
                  id="lastName"
                  required
                  className={styles.formInput}
                  placeholder=" "
                  value={formData.lastName}
                  onChange={handleChange}
                />
                <label htmlFor="lastName" className={styles.formLabel}>
                  Last Name
                </label>
              </div>
            </div>

            <div className={styles.formGroup}>
              <Mail className={styles.inputIcon} size={20} aria-hidden="true" />
              <input
                type="email"
                id="email"
                required
                className={styles.formInput}
                placeholder=" "
                value={formData.email}
                onChange={handleChange}
              />
              <label htmlFor="email" className={styles.formLabel}>
                Email Address
              </label>
            </div>

            <div className={styles.formGroup}>
              <MessageSquare
                className={styles.inputIcon}
                size={20}
                style={{ top: '24px', transform: 'none' }}
                aria-hidden="true"
              />
              <textarea
                id="message"
                required
                className={styles.formTextarea}
                placeholder=" "
                value={formData.message}
                onChange={handleChange}
              />
              <label
                htmlFor="message"
                className={styles.formLabel}
                style={{ top: '24px', transform: 'translateY(-50%)' }}
              >
                Tell us about your project &amp; goals...
              </label>
            </div>

            <button
              type="submit"
              className={styles.submitBtn}
              disabled={status === 'submitting' || status === 'success'}
            >
              <AnimatePresence mode="wait">
                {status === 'idle' && (
                  <motion.span
                    key="idle"
                    className={styles.btnContent}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <span>Send Message on WhatsApp</span>
                    <ArrowUpRight size={20} aria-hidden="true" />
                  </motion.span>
                )}
                {status === 'submitting' && (
                  <motion.span
                    key="submitting"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    Opening WhatsApp...
                  </motion.span>
                )}
                {status === 'success' && (
                  <motion.span
                    key="success"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    Opening WhatsApp Chat! ✓
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
