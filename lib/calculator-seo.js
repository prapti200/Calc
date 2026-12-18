import { CALC_SEO_CATALOG, getCalcSeoEntry } from './seo-catalog';

export const CALCULATOR_SEO_MAP = Object.fromEntries(
  Object.entries(CALC_SEO_CATALOG).map(([id, entry]) => [
    id,
    {
      id: entry.id,
      slug: entry.slug,
      cat: entry.cat,
      canonicalPath: entry.canonicalPath,
      title: entry.metaTitle,
      name: entry.name,
      schemaType: 'SoftwareApplication',
      applicationCategory: entry.applicationCategory,
      priceCurrency: 'USD',
      description: entry.metaDescription,
      keywords: entry.keywords.join(', '),
      faqs: entry.faqs,
    },
  ])
);

export function getCalculatorSeo(calc) {
  if (!calc) return null;
  return CALCULATOR_SEO_MAP[calc.id] || null;
}

export function buildCalculatorPageSchemas(calc) {
  const entry = calc ? getCalcSeoEntry(calc.id) : null;
  if (!entry) return null;

  const baseUrl = 'https://numzyra.com';
  const fullUrl = `${baseUrl}${entry.canonicalPath}`;
  const catNames = {
    financial: 'Financial Calculators',
    fitness: 'Health & Fitness Calculators',
    math: 'Math & Algebra Solvers',
    other: 'Daily Utilities',
    utility: 'Daily Utilities',
    standard: 'Standard & Scientific Calculators',
  };
  const catPaths = {
    financial: '/financial',
    fitness: '/fitness',
    math: '/math',
    other: '/other',
    utility: '/other',
    standard: '/scientific-calculator',
  };

  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: entry.name,
    url: fullUrl,
    operatingSystem: 'All',
    applicationCategory: entry.applicationCategory,
    description: entry.metaDescription,
    keywords: entry.keywords.join(', '),
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };

  const faqSchema =
    // Only the universal guides display the catalog FAQ verbatim.
    !['sec-inflation-calc', 'sec-heloc-calc', 'sec-salary-calc', 'sec-bf-calc', 'sec-factor-calc', 'sec-slope-calc'].includes(entry.id)
    && entry.faqs && entry.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: entry.faqs.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.a,
            },
          })),
        }
      : null;

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
      ...(entry.cat === 'standard' ? [] : [{
        '@type': 'ListItem',
        position: 2,
        name: catNames[entry.cat] || 'Calculators',
        item: `${baseUrl}${catPaths[entry.cat] || '/'}`,
      }]),
      { '@type': 'ListItem', position: entry.cat === 'standard' ? 2 : 3, name: entry.name, item: fullUrl },
    ],
  };

  return {
    softwareSchema,
    faqSchema,
    breadcrumbSchema,
    seo: getCalculatorSeo(calc),
  };
}
