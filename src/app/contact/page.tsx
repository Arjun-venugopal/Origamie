import type { Metadata } from 'next';
import PageHero from '@/components/shared/PageHero';
import { ContactSection } from '@/components/sections';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Start a project with Origamie. Request a free audit, chat directly on WhatsApp, or email hello@origamie.in for a fixed quote within 24 hours.',
  openGraph: {
    title: 'Contact Us | Origamie',
    description:
      'Ready to fold your ideas into reality? Connect with Origamie via WhatsApp or email for a fixed quote within 24 hours.',
    url: '/contact',
  },
};

export default function ContactPage() {
  return (
    <main className="pageMainDark">
      <PageHero
        breadcrumbLabel="Contact Us"
        titlePrefix="Let's talk about "
        titleHighlight="#growth."
        subtitle="Ready to fold your ideas into reality? Reach out below and we'll get back to you within 24 hours."
        compactSubtitleMargin
      />
      <ContactSection />
    </main>
  );
}
