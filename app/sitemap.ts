import type { MetadataRoute } from 'next';
import { CALC_REGISTRY, STANDALONE_PAGES } from '@/lib/registry';

export const dynamic = 'force-static';

function getBaseUrl(): string {
  const raw = (process.env.NEXT_PUBLIC_SITE_URL || '').trim().replace(/\/+$/, '');
  if (!raw || raw.includes('localhost') || raw.includes('.pages.dev') || raw.includes('vercel.app')) {
    return 'https://numzyra.com';
  }
  return raw;
}

const CANONICAL_POLICY_PATHS: Record<string, string> = {
  about: '/about',
  methodology: '/methodology',
  security: '/security',
  privacy: '/privacy-policy',
  terms: '/terms',
  disclaimer: '/disclaimer',
  cookie: '/cookie-policy',
  contact: '/contact',
  editorial: '/editorial-policy',
  affiliate: '/affiliate-disclosure',
};

const MAIN_CATEGORY_HUBS = [
  '/finance',
  '/financial',
  '/health-fitness',
  '/fitness',
  '/math-solvers',
  '/math',
  '/daily-utilities',
  '/other',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getBaseUrl();
  const buildDate = new Date();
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
      lastModified: buildDate,
      changeFrequency,
      priority,
    });
  };

  // 1. Homepage (/)
  pushEntry('/', 'weekly', 1.0);

  // 2. Category hub routes
  for (const categoryPath of MAIN_CATEGORY_HUBS) {
    pushEntry(categoryPath, 'weekly', 0.8);
  }

  // 3. All 45+ calculator routes scanned automatically from CALC_REGISTRY
  for (const item of CALC_REGISTRY) {
    if (item.cat === 'standard') {
      if (item.id === 'box-sci-mode') {
        pushEntry('/scientific', 'weekly', 0.8);
      } else {
        pushEntry('/standard-calculator', 'weekly', 0.8);
      }
      continue;
    }
    pushEntry(`/${item.cat}/${item.slug}`, 'weekly', 0.8);
  }

  // 4. All trust, legal, and policy pages scanned automatically from STANDALONE_PAGES
  const seenPolicyKeys = new Set<string>();
  for (const page of Object.values(STANDALONE_PAGES)) {
    if (!page || seenPolicyKeys.has(page.key)) continue;
    seenPolicyKeys.add(page.key);
    const canonicalPath = CANONICAL_POLICY_PATHS[page.key] || `/${page.slug}`;
    pushEntry(canonicalPath, 'monthly', 0.5);
  }

  return entries;
}
