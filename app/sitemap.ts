import type { MetadataRoute } from 'next';
import { CALC_REGISTRY, STANDALONE_PAGES } from '@/lib/registry';
import { getCalcSeoEntry } from '@/lib/seo-catalog';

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
  '/financial',
  '/fitness',
  '/math',
  '/other',
  '/utility',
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

  // 2. Canonical category hub routes
  for (const categoryPath of MAIN_CATEGORY_HUBS) {
    pushEntry(categoryPath, 'weekly', 0.8);
  }

  // 3. All 45 canonical calculator routes from CALC_REGISTRY + CALC_SEO_CATALOG
  for (const item of CALC_REGISTRY) {
    const seoEntry = getCalcSeoEntry(item.id);
    if (seoEntry?.canonicalPath) {
      pushEntry(seoEntry.canonicalPath, 'weekly', 0.9);
    } else if (item.cat === 'standard') {
      pushEntry(
        item.id === 'box-sci-mode' ? '/scientific-calculator' : '/standard-calculator',
        'weekly',
        0.8
      );
    } else {
      pushEntry(`/${item.cat}/${item.slug}`, 'weekly', 0.9);
    }
  }

  // 4. All trust, legal, and policy pages
  const seenPolicyKeys = new Set<string>();
  for (const page of Object.values(STANDALONE_PAGES)) {
    if (!page || seenPolicyKeys.has(page.key)) continue;
    seenPolicyKeys.add(page.key);
    const canonicalPath = CANONICAL_POLICY_PATHS[page.key] || `/${page.slug}`;
    pushEntry(canonicalPath, 'monthly', 0.5);
  }

  return entries;
}
