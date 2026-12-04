import type { Metadata } from 'next';
import PageHero from '@/components/shared/PageHero';
import { AboutStorySection, AboutValuesSection } from '@/components/sections';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about the team, story, and values of Origamie. We build conversion-first websites and digital products that pay for themselves.',
  openGraph: {
    title: 'About Us | Origamie',
    description:
      'Learn about the team, story, and values of Origamie — high-conversion design and engineering.',
    url: '/about',
  },
};

export default function AboutPage() {
  return (
    <main className="pageMainDark">
      <PageHero
        titlePrefix={
          <>
            We build brands that
            <br />
            people actually{' '}
          </>
        }
        titleHighlight="#love."
        subtitle="We are a digital studio focused on high-conversion design, bridging the gap between beautiful aesthetics and profitable business outcomes."
      />
      <AboutStorySection />
      <AboutValuesSection />
    </main>
  );
}
