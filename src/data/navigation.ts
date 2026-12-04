import type { FooterLink, NavItem } from '@/types';

export const NAV_ITEMS: NavItem[] = [
  {
    label: 'About',
    href: '/about',
    previewTitle: 'Our Philosophy & Craft',
    previewDesc: 'Merging origami-inspired clarity with senior branding and digital engineering.',
    tag: 'THE STUDIO',
  },
  {
    label: 'Services',
    href: '/services',
    previewTitle: 'Core Capabilities',
    previewDesc: 'Branding, Digital Marketing, Website Development & Video Production under one roof.',
    tag: 'WHAT WE DO',
  },
  {
    label: 'Work',
    href: '/works',
    previewTitle: 'Selected Case Studies',
    previewDesc: 'Real growth transformations across brand identity, web platforms, and performance.',
    tag: 'PORTFOLIO',
  },
  {
    label: 'Contact',
    href: '/contact',
    previewTitle: 'Start a Project',
    previewDesc: 'Book a discovery session or request a free brand and digital audit.',
    tag: 'ENQUIRE',
  },
];

export const FOOTER_SERVICE_LINKS: FooterLink[] = [
  { label: 'Branding & Design', href: '/services' },
  { label: 'Digital Marketing', href: '/services' },
  { label: 'Website Development', href: '/services' },
  { label: 'App Development', href: '/services' },
  { label: 'Video Production', href: '/services' },
];

export const FOOTER_COMPANY_LINKS: FooterLink[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Works', href: '/works' },
  { label: 'Process', href: '/#process' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Contact', href: '/contact' },
];

export const FOOTER_BOTTOM_LINKS: FooterLink[] = [
  { label: 'Works', href: '/works' },
  { label: 'Services', href: '/services' },
  { label: 'Start a Project', href: '/contact' },
];
