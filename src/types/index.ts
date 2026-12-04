import type { ReactNode } from 'react';

export interface NavItem {
  label: string;
  href: string;
  badge?: string;
  previewTitle: string;
  previewDesc: string;
  tag: string;
}

export interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

export type ServiceIconKey =
  | 'megaphone'
  | 'search'
  | 'infinity'
  | 'mouse-pointer'
  | 'pen-tool'
  | 'video'
  | 'globe'
  | 'smartphone'
  | 'film';

export interface MarqueeServiceItem {
  id: number;
  titleBlack: string;
  titleBlue: string;
  desc: string;
  iconKey: ServiceIconKey;
}

export interface SpecialistService {
  number: string;
  titleLines: string[];
  description: string;
  href: string;
}

export type DisciplineTheme = 'royal-blue' | 'dark-navy' | 'lavender' | 'periwinkle';

export interface ServiceDiscipline {
  id: string;
  title: string;
  exploreLabel: string;
  description: string;
  tags: string[];
  image: string;
  imageAlt: string;
  href: string;
  theme: DisciplineTheme;
  isLight: boolean;
}

export interface WorkItem {
  id: number;
  title: string;
  category: string;
  metric?: string;
  metricLabel?: string;
  image: string;
  link: string;
  year: string;
  deliverable: string;
  tags?: string[];
  isComingSoon?: boolean;
}

export interface FeaturedWorkItem {
  id: string;
  title: string;
  category: string;
  year?: string;
  description: string;
  services: string[];
  image: string;
  imageAlt: string;
  href: string;
  ctaLabel: string;
  isExternal?: boolean;
  verifiedMetric?: {
    value: string;
    label: string;
  };
  isFeatured?: boolean;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export type ValueIconKey = 'pen-tool' | 'target' | 'shield-check' | 'zap';

export interface CompanyValue {
  id: number;
  title: string;
  desc: string;
  iconKey: ValueIconKey;
}

export interface FaqItem {
  question: ReactNode;
  answer: ReactNode;
}
