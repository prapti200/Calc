import { getAppHtml } from '@/lib/template';
import { getAllStaticCalcParams, getCalc } from '@/lib/registry';
import OmniCalcClient from '@/components/OmniCalcClient';
import CalculatorJsonLd from '@/components/CalculatorJsonLd';
import { buildCalculatorPageSchemas } from '@/lib/calculator-seo';
import { pages, pageMetadata } from '@/lib/site-meta';
import { notFound } from 'next/navigation';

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
  if (!calc || !pages[calc.id]) notFound();
  return pageMetadata(pages[calc.id]);
}

export default function CalculatorPage({ params }) {
  const { category, slug } = params;
  const calc = resolveTargetCalc(category, slug);
  const html = getAppHtml(`${category}/${slug}`);
  const bundle = buildCalculatorPageSchemas(calc);
  if (!bundle) notFound();
  const { softwareSchema, breadcrumbSchema, faqSchema } = bundle;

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
