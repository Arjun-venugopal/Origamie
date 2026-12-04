import type {
  MarqueeServiceItem,
  ServiceDiscipline,
  SpecialistService,
} from '@/types';

export const MARQUEE_SERVICES: MarqueeServiceItem[] = [
  {
    id: 1,
    titleBlack: 'Digital',
    titleBlue: 'marketing',
    desc: 'Grow online with targeted campaigns, social media marketing, and lead generation.',
    iconKey: 'megaphone',
  },
  {
    id: 2,
    titleBlack: 'Search Engine',
    titleBlue: 'Optimization',
    desc: 'Improve Google rankings, website visibility, organic traffic, and business enquiries.',
    iconKey: 'search',
  },
  {
    id: 3,
    titleBlack: 'Meta',
    titleBlue: 'ads',
    desc: 'Reach customers through Facebook and Instagram ads that generate quality leads.',
    iconKey: 'infinity',
  },
  {
    id: 4,
    titleBlack: 'Google',
    titleBlue: 'ads',
    desc: 'Drive instant traffic and enquiries with high-performing Google ads campaigns.',
    iconKey: 'mouse-pointer',
  },
  {
    id: 5,
    titleBlack: 'Graphics',
    titleBlue: 'Designing',
    desc: 'Visually stunning branding, social media posters, and marketing design materials.',
    iconKey: 'pen-tool',
  },
  {
    id: 6,
    titleBlack: 'Motion',
    titleBlue: 'Graphics',
    desc: 'Engage your audience with animated videos, motion ads, and visual creations.',
    iconKey: 'video',
  },
  {
    id: 7,
    titleBlack: 'Web',
    titleBlue: 'development',
    desc: 'Build fast, responsive, SEO-friendly websites that support your business growth online.',
    iconKey: 'globe',
  },
  {
    id: 8,
    titleBlack: 'App',
    titleBlue: 'development',
    desc: 'Develop custom, user-friendly mobile apps with profitable business-focused features.',
    iconKey: 'smartphone',
  },
  {
    id: 9,
    titleBlack: 'Post-Production /',
    titleBlue: 'video editing',
    desc: 'Cinematic video editing, high-end color grading, sound design, and commercial video creation.',
    iconKey: 'film',
  },
];

export const SPECIALIST_SERVICES: SpecialistService[] = [
  {
    number: '01',
    titleLines: ['SEO & Google', 'Business Profile'],
    description:
      'Improve your visibility on Google Search and Maps, helping potential customers discover your business.',
    href: '/contact',
  },
  {
    number: '02',
    titleLines: ['Meta & Google', 'Ads'],
    description:
      'Performance-driven campaigns across Facebook, Instagram and Google, designed to generate quality leads.',
    href: '/contact',
  },
  {
    number: '03',
    titleLines: ['Social Media', 'Management'],
    description:
      'Strategic content planning, creative designs, reels and consistent social media management.',
    href: '/contact',
  },
  {
    number: '04',
    titleLines: ['Branding & Logo', 'Design'],
    description:
      'Distinctive visual identities, memorable logos and brand guidelines that make your business stand out.',
    href: '/contact',
  },
  {
    number: '05',
    titleLines: ['Website', 'Development'],
    description:
      'Fast, responsive websites engineered with clean architecture to showcase your brand and convert visitors.',
    href: '/contact',
  },
  {
    number: '06',
    titleLines: ['Video', 'Production'],
    description:
      'Brand films, product showcases and high-impact commercial reels crafted to capture attention and elevate your story.',
    href: '/contact',
  },
];

export const CAPABILITY_DISCIPLINES: ServiceDiscipline[] = [
  {
    id: '01',
    title: 'Branding',
    exploreLabel: 'Explore Branding',
    description:
      'We craft distinctive brand identities and positioning systems that communicate your values, command attention and create lasting recognition.',
    tags: [
      'Logo & Visual Identity',
      'Brand Strategy & Positioning',
      'Brand Guidelines',
      'Packaging & Print Collateral',
    ],
    image: '/images/services/branding-mockup.jpg',
    imageAlt: 'Origamie luxury textured cardstock hangtag branding mockup on navy fabric',
    imagePosition: 'center center',
    collapsedImagePosition: 'center center',
    href: '/services',
    theme: 'royal-blue',
    isLight: false,
  },
  {
    id: '02',
    title: 'Digital Marketing',
    exploreLabel: 'Explore Digital Marketing',
    description:
      'Marketing built to be measured, not just admired. From technical SEO and content to paid campaigns on Meta and Google, we manage the full funnel.',
    tags: [
      'Meta & Instagram Ads',
      'Google Search Campaigns',
      'Search Engine Optimization',
      'Social Growth Strategy',
    ],
    image: '/images/services/marketing-mockup.jpg',
    imageAlt: 'Origamie smartphone social media campaign mockup on midnight blue pedestal',
    imagePosition: 'center center',
    collapsedImagePosition: 'center center',
    href: '/services',
    theme: 'dark-blue',
    isLight: false,
  },
  {
    id: '03',
    title: 'Website Development',
    exploreLabel: 'Explore Website Development',
    description:
      'Your website is often the first real interaction someone has with your business. We design and engineer fast, conversion-focused sites built to scale.',
    tags: [
      'Custom Website Design',
      'Next.js & React Development',
      'Responsive UI/UX Systems',
      'Speed & SEO Optimization',
    ],
    image: '/images/services/web-mockup.jpg',
    imageAlt: 'Origamie luxury dark-mode editorial website displayed on a modern laptop',
    imagePosition: 'center 48%',
    collapsedImagePosition: 'center 48%',
    href: '/services',
    theme: 'light-lavender',
    isLight: true,
  },
  {
    id: '04',
    title: 'Video Production',
    exploreLabel: 'Explore Video Production',
    description:
      'From creative direction and studio shoots to final color grade, we produce commercial films and motion craft that elevate your brand story.',
    tags: [
      'Commercial Brand Films',
      'Product Showcase Reels',
      'Motion Graphics & 3D',
      'Post-Production & Editing',
    ],
    image: '/images/services/video-mockup.jpg',
    imageAlt: 'Cinema camera rig filming a luxury bottle inside a moody blue production studio',
    imagePosition: 'center 46%',
    collapsedImagePosition: '68% 46%',
    href: '/services',
    theme: 'periwinkle',
    isLight: true,
  },
];

export const CONTACT_PROJECT_TYPES: string[] = [
  'Website Design',
  'Branding',
  'Web Development',
  'Growth & CRO',
];
