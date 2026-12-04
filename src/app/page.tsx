import type { Metadata } from 'next';
import {
  HeroSection,
  ServicesMarqueeSection,
  WhyOrigamieSection,
  CapabilitiesSection,
  ProcessTimelineSection,
  FeaturedWorkSection,
  FaqSection,
} from '@/components/sections';
import styles from './home.module.css';

export const metadata: Metadata = {
  title: 'Origamie | Creative Studio — Websites & Brands Engineered to Convert',
  description:
    'Origamie blends editorial brand design with conversion engineering for founders and marketing teams — typically delivering 2–4x more qualified leads in 90 days.',
};

export default function HomePage() {
  return (
    <main className="pageMainLight">
      <HeroSection />
      <ServicesMarqueeSection />
      <WhyOrigamieSection />
      <CapabilitiesSection />
      <ProcessTimelineSection />
      <div className={styles.workFaqWrapper}>
        <div className={styles.sharedBlueSpread} aria-hidden="true" />
        <div className={styles.sharedBlueSpreadWide} aria-hidden="true" />
        <FeaturedWorkSection transparentSurface />
        <FaqSection transparentSurface />
      </div>
    </main>
  );
}
