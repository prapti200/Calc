import type { MetadataRoute } from 'next';
import { pages } from '@/lib/site-meta';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const raw = (process.env.NEXT_PUBLIC_SITE_URL || '').trim().replace(/\/+$/, '');
  const baseUrl = !raw || /localhost|\.pages\.dev|vercel\.app/.test(raw)
    ? 'https://numzyra.com'
    : raw;

  // Each directory, tool or policy has one preferred path, regardless of its aliases.
  return Object.values(pages).map(page => ({ url: baseUrl + page.path }));
}
