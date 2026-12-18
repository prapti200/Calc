import { getAppHtml } from '@/lib/template';
import { getAllSingleSegmentParams, getCalc, STANDALONE_PAGES, normalizeSuiteKey } from '@/lib/registry';
import OmniCalcClient from '@/components/OmniCalcClient';
import CalculatorJsonLd from '@/components/CalculatorJsonLd';
import { buildCalculatorPageSchemas } from '@/lib/calculator-seo';
import { pages, pageMetadata } from '@/lib/site-meta';

export function generateStaticParams() {
  return getAllSingleSegmentParams().map(category => ({ category }));
}

export async function generateMetadata({ params }) {
  const { category } = params;
  const key = STANDALONE_PAGES[category]?.key || getCalc(category)?.id || normalizeSuiteKey(category);
  return pageMetadata(pages[key] || pages.home);
}

export default function CategoryPage({ params }) {
  const { category } = params;
  const html = getAppHtml(category);

  const lower = (category || '').toLowerCase();
  const singleCalc = getCalc(category);
  const isAbout = lower === 'about' || lower === 'about-us';
  const isMethodology = lower === 'methodology' || lower === 'formula-standards';
  const singleCalcSchemas = singleCalc ? buildCalculatorPageSchemas(singleCalc) : null;

  const methodologySchema = isMethodology ? {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "headline": "Formula & Accuracy Standards — Verified Financial, Clinical & IEEE 754 Calculator Math",
    "name": "Formula & Accuracy Standards • Verified Calculator Math | Numzyra",
    "description": "Technical verification standards for accurate online calculator formulas, reducing-balance EMI amortization, US Navy body fat & EMI formula standards, IOM maternal targets, and IEEE 754 floating-point precision.",
    "keywords": "accurate online calculator formulas, verified financial calculator math, US Navy body fat & EMI formula standards, IEEE 754 precision",
    "dateModified": "2026-12-01",
    "url": "https://numzyra.com/methodology",
    "author": {
      "@type": "Organization",
      "name": "Numzyra",
      "url": "https://numzyra.com/"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Numzyra",
      "url": "https://numzyra.com/"
    }
  } : null;

  const aboutPageSchema = isAbout ? {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "About Numzyra • Free Modern Online Calculator Suite (45 Tools)",
    "url": "https://numzyra.com/about",
    "description": "Numzyra is a privacy-first modern online calculator studio offering 45 free online calculator suite tools across finance, health, math, daily utilities, and scientific computation.",
    "mainEntity": {
      "@type": "Organization",
      "name": "Numzyra",
      "url": "https://numzyra.com/"
    }
  } : null;

  return (
    <>
      {aboutPageSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageSchema) }}
        />
      )}
      {methodologySchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(methodologySchema) }}
        />
      )}
      {singleCalcSchemas && (
        <CalculatorJsonLd
          softwareSchema={singleCalcSchemas.softwareSchema}
          breadcrumbSchema={singleCalcSchemas.breadcrumbSchema}
          faqSchema={singleCalcSchemas.faqSchema}
        />
      )}
      <div id="omnicalc-app-root" dangerouslySetInnerHTML={{ __html: html }} suppressHydrationWarning />
      <OmniCalcClient />
    </>
  );
}

