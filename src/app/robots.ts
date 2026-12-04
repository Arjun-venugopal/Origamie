import type { MetadataRoute } from 'next';
import { COMPANY_INFO } from '@/data/company';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = COMPANY_INFO.siteUrl.replace(/\/$/, '');

  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
