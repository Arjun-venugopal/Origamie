import type { Metadata } from 'next';
import { Inter, Outfit, Urbanist, Playfair_Display } from 'next/font/google';
import './globals.css';
import { COMPANY_INFO } from '@/data/company';
import Header from '@/components/layout/Header';
import GlobalCTA from '@/components/layout/GlobalCTA';
import Footer from '@/components/layout/Footer';
import SmoothScroll from '@/components/layout/SmoothScroll';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
});

const urbanist = Urbanist({
  subsets: ['latin'],
  variable: '--font-urbanist',
  display: 'swap',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  style: ['normal', 'italic'],
});

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY_INFO.siteUrl),
  title: {
    default: 'Origamie | Creative Studio — Websites & Brands Engineered to Convert',
    template: '%s | Origamie',
  },
  description:
    'Origamie is a creative studio for founders and marketing teams who want a beautiful site that actually sells. We design, build and grow it — typically 2–4x more qualified leads within 90 days.',
  keywords: [
    'Origamie',
    'creative studio',
    'web design',
    'branding',
    'conversion design',
    'digital marketing',
    'SEO',
    'web development',
    'app development',
  ],
  openGraph: {
    title: 'Origamie | Creative Studio',
    description:
      'Websites & brands engineered to convert. We design, build and grow it — typically 2–4x more qualified leads within 90 days.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Origamie',
    url: '/',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Origamie | Creative Studio',
    description: 'Websites & brands engineered to convert.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${outfit.variable} ${urbanist.variable} ${playfairDisplay.variable}`}
        suppressHydrationWarning
      >
        <SmoothScroll>
          <Header />
          {children}
          <GlobalCTA />
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
