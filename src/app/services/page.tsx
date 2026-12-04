import type { Metadata } from 'next';
import PageHero from '@/components/shared/PageHero';
import {
  ServicesCatalogSection,
  CapabilitiesSection,
  ProcessTimelineSection,
} from '@/components/sections';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Branding, digital marketing, SEO, Meta & Google ads, Next.js web development, mobile app development, and commercial video post-production.',
  openGraph: {
    title: 'Services | Origamie',
    description:
      'End-to-end brand identity, web & app engineering, digital marketing, and video production designed to scale your business.',
    url: '/services',
  },
};

export default function ServicesPage() {
  return (
    <main className="pageMainLight">
      <PageHero
        breadcrumbLabel="Services"
        titlePrefix="Expertise that "
        titleHighlight="#scales."
        subtitle="From brand identity to complex web applications, we provide end-to-end digital services designed to accelerate your growth and outperform your competitors."
      />
      <CapabilitiesSection theme="light" roundedTop />
      <ServicesCatalogSection />
      <ProcessTimelineSection />
    </main>
  );
}
