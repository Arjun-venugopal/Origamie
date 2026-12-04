import type { Metadata } from 'next';
import PageHero from '@/components/shared/PageHero';
import { WorksShowcaseSection } from '@/components/sections';

export const metadata: Metadata = {
  title: 'Works',
  description:
    'Explore Origamie case studies and digital products across healthcare, web applications, e-commerce, and brand identity.',
  openGraph: {
    title: 'Selected Works | Origamie',
    description:
      'Explore a curated selection of our finest digital experiences combining aesthetics with conversion engineering.',
    url: '/works',
  },
};

export default function WorksPage() {
  return (
    <main className="pageMainDark">
      <PageHero
        breadcrumbLabel="Works"
        titlePrefix="Projects that "
        titleHighlight="#perform."
        subtitle="Explore a curated selection of our finest digital experiences. We combine immersive aesthetics with bulletproof engineering."
      />
      <WorksShowcaseSection />
    </main>
  );
}
