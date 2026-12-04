import type { FeaturedWorkItem, WorkItem } from '@/types';

export const FEATURED_HOMEPAGE_WORK: FeaturedWorkItem[] = [
  {
    id: 'healfort',
    title: 'HealFort Hospital',
    category: 'Healthcare • Live Client Platform',
    year: '2025',
    description:
      'Designed and engineered an accessible, conversion-focused digital platform for orthopaedic and trauma care services, streamlining specialist discovery and patient enquiries.',
    services: ['Web Applications', 'Web Design', 'Conversion UX'],
    image: '/images/projects/healfort-hospital.jpg',
    imageAlt: 'HealFort Hospital responsive healthcare website platform built by Origamie',
    href: 'https://healforthospital.com/',
    ctaLabel: 'Visit Live Project',
    isExternal: true,
    verifiedMetric: {
      value: '+240%',
      label: 'Online Patient Inquiries',
    },
    isFeatured: true,
  },
  {
    id: 'brand-craft',
    title: 'Editorial Brand & Packaging System',
    category: 'Brand Identity • Studio Showcase',
    description:
      'Tactile identity architecture pairing distinctive logo craftsmanship, print-ready packaging collateral, and structured visual guidelines built for lasting brand recognition.',
    services: ['Brand Identity', 'Logo Systems', 'Print Collateral'],
    image: '/images/services/branding-mockup.jpg',
    imageAlt: 'Origamie studio textured cardstock hangtag and packaging brand identity work',
    href: '/works',
    ctaLabel: 'View Portfolio',
  },
  {
    id: 'web-motion',
    title: 'Interactive Web & Visual Direction',
    category: 'Web & Film • Studio Showcase',
    description:
      'High-contrast editorial digital experiences combining modular frontend architecture, responsive UI systems, and commercial video direction for modern brands.',
    services: ['Website Development', 'UI/UX Systems', 'Video Direction'],
    image: '/images/services/web-mockup.jpg',
    imageAlt: 'Origamie dark-mode editorial website interface design showcased on a laptop',
    href: '/works',
    ctaLabel: 'Explore Works',
  },
];

export const WORK_CATEGORIES: string[] = [
  'All Projects',
  'Healthcare',
  'Web Applications',
  'E-Commerce',
  'Brand Identity',
  'Web Design',
];

export const WORK_PROJECTS: WorkItem[] = [
  {
    id: 1,
    title: 'HealFort Hospital',
    category: 'Healthcare',
    metric: '+240%',
    metricLabel: 'Online Patient Inquiries',
    image: '/images/projects/healfort-hospital.jpg',
    link: 'https://healforthospital.com/',
    year: '2025',
    deliverable: 'Advanced Orthopaedic & Trauma Care Platform',
    tags: ['Web Applications', 'Web Design'],
    isComingSoon: false,
  },
  {
    id: 2,
    title: 'Apex Fintech Dashboard',
    category: 'Web Applications',
    image: '/images/editorial/hand.jpg',
    link: '#',
    year: '2026',
    deliverable: 'Web App & Design System',
    tags: ['Web Design'],
    isComingSoon: true,
  },
  {
    id: 3,
    title: 'Veloce Athletic Gear',
    category: 'E-Commerce',
    image: '/images/editorial/runner.jpg',
    link: '#',
    year: '2026',
    deliverable: 'Headless E-Commerce & CRO',
    isComingSoon: true,
  },
  {
    id: 4,
    title: 'Aura Studio Rebrand',
    category: 'Brand Identity',
    image: '/images/editorial/people.jpg',
    link: '#',
    year: '2025',
    deliverable: 'Brand Strategy & 3D Experience',
    isComingSoon: true,
  },
  {
    id: 5,
    title: 'Pulse AI SaaS Platform',
    category: 'Web Design',
    image: '/images/editorial/hand.jpg',
    link: '#',
    year: '2025',
    deliverable: 'High-Converting Web Design',
    tags: ['Web Applications'],
    isComingSoon: true,
  },
];
