import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

function getBaseUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || 'https://getcalcora.com';
  return raw.replace(/\/+$/, '');
}

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getBaseUrl();

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: '/api/',
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
