import { getAppHtml } from '@/lib/template';
import { getAllStaticCalcParams, getCalc } from '@/lib/registry';
import OmniCalcClient from '@/components/OmniCalcClient';
import CalculatorJsonLd from '@/components/CalculatorJsonLd';
import { buildCalculatorPageSchemas } from '@/lib/calculator-seo';
import { getCalcSeoEntry } from '@/lib/seo-catalog';

export async function generateStaticParams() {
  return getAllStaticCalcParams();
}

function resolveTargetCalc(category, slug) {
  const lowerCat = (category || '').toLowerCase();
  const lowerSlug = (slug || '').toLowerCase();
  const direct = getCalc(lowerCat, lowerSlug);
  if (direct) return direct;
  if (lowerCat === 'standard' && (lowerSlug === 'scientific' || lowerSlug === 'scientific-calculator')) {
    return getCalc('standard', 'scientific-calculator');
  }
  if (lowerCat === 'standard' && (lowerSlug === 'standard' || lowerSlug === 'standard-calculator')) {
    return getCalc('standard', 'standard-calculator');
  }
  return null;
}

export async function generateMetadata({ params }) {
  const { category, slug } = params;
  const calc = resolveTargetCalc(category, slug);
  const entry = getCalcSeoEntry(calc?.id);

  if (entry) {
    const canonicalUrl = `https://numzyra.com${entry.canonicalPath}`;
    return {
      title: {
        absolute: entry.metaTitle,
      },
      description: entry.metaDescription,
      keywords: [...entry.keywords],
      alternates: {
        canonical: canonicalUrl,
      },
      openGraph: {
        siteName: 'Numzyra',
        type: 'website',
        title: entry.metaTitle,
        description: entry.metaDescription,
        url: canonicalUrl,
        images: ['/assets/numzyra-logo-full.jpg'],
      },
      twitter: {
        card: 'summary_large_image',
        title: entry.metaTitle,
        description: entry.metaDescription,
        images: ['/assets/numzyra-logo-full.jpg'],
      },
    };
  }

  const fallbackName = (calc?.title || slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())).trim();
  const fallbackTitle = `${fallbackName} – Free Online Tool | Numzyra`;
  const fallbackDesc = `Calculate ${fallbackName.toLowerCase()} results instantly with Numzyra's free online tool. Step-by-step formulas & visual breakdowns—fast, accurate, no sign-up.`;
  const fallbackUrl = `https://numzyra.com/${category}/${slug}`;

  return {
    title: {
      absolute: fallbackTitle,
    },
    description: fallbackDesc,
    alternates: { canonical: fallbackUrl },
    openGraph: {
      siteName: 'Numzyra',
      type: 'website',
      title: fallbackTitle,
      description: fallbackDesc,
      url: fallbackUrl,
      images: ['/assets/numzyra-logo-full.jpg'],
    },
    twitter: {
      card: 'summary_large_image',
      title: fallbackTitle,
      description: fallbackDesc,
      images: ['/assets/numzyra-logo-full.jpg'],
    },
  };
}

export default function CalculatorPage({ params }) {
  const { category, slug } = params;
  const calc = resolveTargetCalc(category, slug);
  const html = getAppHtml(`${category}/${slug}`);
  const bundle = calc ? buildCalculatorPageSchemas(calc) : null;

  const fallbackTitle = (calc?.title || slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())).trim();
  const fallbackAppCat =
    calc?.cat === 'financial' || category === 'finance' || category === 'financial'
      ? 'FinanceApplication'
      : calc?.cat === 'fitness' || category === 'health' || category === 'fitness'
        ? 'HealthApplication'
        : calc?.cat === 'math' || category === 'math'
          ? 'EducationalApplication'
          : 'UtilitiesApplication';

  const softwareSchema = bundle?.softwareSchema || {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: fallbackTitle,
    url: `https://numzyra.com/${category}/${slug}`,
    operatingSystem: 'All',
    applicationCategory: fallbackAppCat,
    description: `Free 100% client-side ${fallbackTitle} with formulas, worked examples, and downloadable results.`,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };

  const faqSchema = bundle?.faqSchema || null;
  const breadcrumbSchema = bundle?.breadcrumbSchema || {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://numzyra.com/' },
      {
        '@type': 'ListItem',
        position: 2,
        name: category.charAt(0).toUpperCase() + category.slice(1),
        item: `https://numzyra.com/${category}`,
      },
      { '@type': 'ListItem', position: 3, name: fallbackTitle, item: `https://numzyra.com/${category}/${slug}` },
    ],
  };

  return (
    <>
      <CalculatorJsonLd
        softwareSchema={softwareSchema}
        breadcrumbSchema={breadcrumbSchema}
        faqSchema={faqSchema}
      />
      <div id="omnicalc-app-root" dangerouslySetInnerHTML={{ __html: html }} suppressHydrationWarning />
      <OmniCalcClient />
    </>
  );
}
