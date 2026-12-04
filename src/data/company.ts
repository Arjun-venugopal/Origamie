import type { FooterLink } from '@/types';

const WHATSAPP_NUMBER = '919074749774';

export const COMPANY_INFO = {
  name: 'Origamie',
  brandWordmark: 'origamie',
  brandSuffix: 'studio',
  subLabel: 'Branding • Digital Studio',
  tagline:
    'Your creative & digital growth partner — websites & brands engineered to convert.',
  email: 'hello@origamie.in',
  phoneDisplay: '+91 90747 49774',
  phoneHref: `tel:+${WHATSAPP_NUMBER}`,
  whatsappNumber: WHATSAPP_NUMBER,
  whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}`,
  location: 'Calicut, Kerala, India',
  region: 'Kerala, India (IST)',
  timezone: 'Asia/Kolkata',
  availability: 'ACCEPTING NEW PROJECTS',
  openForWorkLabel: 'OPEN FOR WORK',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://origamie.in',
  buildWhatsAppUrl(message: string): string {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  },
} as const;

export const SOCIAL_LINKS: FooterLink[] = [
  { label: 'Instagram', href: 'https://www.instagram.com/origamie.in/', external: true },
  { label: 'Facebook', href: 'https://www.facebook.com/origamie.in/', external: true },
  { label: 'WhatsApp', href: COMPANY_INFO.whatsappUrl, external: true },
  { label: 'Email Us', href: `mailto:${COMPANY_INFO.email}`, external: false },
];

export const HEADER_SOCIAL_LINKS: FooterLink[] = [
  { label: 'Instagram ↗', href: 'https://www.instagram.com/origamie.in/', external: true },
  { label: 'Facebook ↗', href: 'https://www.facebook.com/origamie.in/', external: true },
  { label: 'WhatsApp ↗', href: COMPANY_INFO.whatsappUrl, external: true },
];
