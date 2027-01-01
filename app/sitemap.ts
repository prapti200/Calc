import { tools } from '@/lib/health-tools';
import type { MetadataRoute } from 'next';
import {
  CALC_REGISTRY,
  CANONICAL_CATEGORIES,
  getCanonicalPathForCalc,
  getCanonicalStandalonePaths,
} from '@/lib/registry';

export const dynamic = 'force-static';

function getBaseUrl(): string {
  const raw = (process.env.NEXT_PUBLIC_SITE_URL || '').trim().replace(/\/+$/, '');
  if (!raw || raw.includes('localhost') || raw.includes('.pages.dev') || raw.includes('vercel.app')) {
    return 'https://numzyra.com';
  }
  return raw;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getBaseUrl();
  const entries: MetadataRoute.Sitemap = [];
  const seen = new Set<string>();

  const pushEntry = (
    path: string,
    changeFrequency: 'weekly' | 'monthly',
    priority: number
  ) => {
    const normalizedPath = path === '/' ? '/' : path.startsWith('/') ? path : `/${path}`;
    const url = normalizedPath === '/' ? `${baseUrl}/` : `${baseUrl}${normalizedPath}`;
    if (seen.has(url)) return;
    seen.add(url);
    entries.push({
      url,
      changeFrequency,
      priority,
    });
  };

  // 1. Homepage (/)
  pushEntry('/', 'weekly', 1.0);

  // 2. Canonical Category Hubs ONLY (no aliases)
  for (const cat of CANONICAL_CATEGORIES) {
    pushEntry(`/${cat}`, 'weekly', 0.9);
  }

  // 3. All Canonical Calculators & Keypads directly from CALC_REGISTRY
  for (const item of CALC_REGISTRY) {
    pushEntry(getCanonicalPathForCalc(item), 'weekly', 0.8);
  }

  // 4. Canonical Legal, About & Methodology Trust Pages ONLY (no aliases)
  for (const slug of getCanonicalStandalonePaths()) {
    const isTrustCore = slug === 'about' || slug === 'methodology' || slug === 'security';
    pushEntry(`/${slug}`, 'monthly', isTrustCore ? 0.6 : 0.4);
  }

  for (const [path] of Object.values(tools)) pushEntry(path, "monthly", 0.7);
  return entries;
}
