import { getAppHtml } from '@/lib/template';
import { getAllSingleSegmentParams, getCalc, STANDALONE_PAGES, normalizeSuiteKey } from '@/lib/registry';
import OmniCalcClient from '@/components/OmniCalcClient';
import CalculatorJsonLd from '@/components/CalculatorJsonLd';
import { buildCalculatorPageSchemas } from '@/lib/calculator-seo';
import { getCalcSeoEntry } from '@/lib/seo-catalog';

function resolveSingleCalc(category) {
  const lower = (category || '').toLowerCase();
  if (lower === 'scientific' || lower === 'sci' || lower === 'scientific-calculator' || lower === 'scientific-keypad') {
    return getCalc('standard', 'scientific-calculator');
  }
  if (lower === 'standard' || lower === 'standard-calculator' || lower === 'standard-keypad') {
    return getCalc('standard', 'standard-calculator');
  }
  return getCalc(lower);
}

export async function generateStaticParams() {
  const allParams = getAllSingleSegmentParams();
  return allParams.map(category => ({ category }));
}

export async function generateMetadata({ params }) {
  const { category } = params;
  const lower = (category || '').toLowerCase();

  const singleMatch = resolveSingleCalc(category);
  const singleEntry = getCalcSeoEntry(singleMatch?.id);
  if (singleEntry && !STANDALONE_PAGES[category]) {
    const canonicalUrl = `https://numzyra.com${singleEntry.canonicalPath}`;
    return {
      title: {
        absolute: singleEntry.metaTitle,
      },
      description: singleEntry.metaDescription,
      keywords: [...singleEntry.keywords],
      alternates: {
        canonical: canonicalUrl,
      },
      openGraph: {
        siteName: 'Numzyra',
        type: 'website',
        title: singleEntry.metaTitle,
        description: singleEntry.metaDescription,
        url: canonicalUrl,
        images: ['/assets/numzyra-logo-full.jpg'],
      },
      twitter: {
        card: 'summary_large_image',
        title: singleEntry.metaTitle,
        description: singleEntry.metaDescription,
        images: ['/assets/numzyra-logo-full.jpg'],
      },
    };
  }

  if (STANDALONE_PAGES[category]) {
    const p = STANDALONE_PAGES[category];
    const standaloneMetaMap = {
      about: {
        title: 'About Numzyra – 45+ Free Client-Side Calculators | Numzyra',
        description:
          'Discover Numzyra, a privacy-first online calculator suite with 45+ audited finance, health, math, daily utility, and scientific tools—fast, accurate, no sign-up.',
      },
      privacy: {
        title: 'Privacy Policy – 100% Browser-Based Processing | Numzyra',
        description:
          'Read the Numzyra Privacy Policy covering 100% client-side computation, local browser history controls, analytics, and ad cookie choices on numzyra.com.',
      },
      methodology: {
        title: 'Formula & Accuracy Standards – Verified Math | Numzyra',
        description:
          'Explore verified formulas behind Numzyra: reducing-balance EMI, US Navy body fat, IOM targets, MoSPI CPI inflation & IEEE 754 math—fast, accurate, no sign-up.',
      },
      security: {
        title: 'Security Architecture – Private Browser Sandbox | Numzyra',
        description:
          'Zero-server, zero-telemetry calculator architecture. Every financial, health, and math calculation on Numzyra stays strictly inside your local browser.',
      },
      contact: {
        title: 'Contact & Tool Requests – Free Online Support | Numzyra',
        description:
          'Contact Numzyra support to request a new online calculator, report a formula issue, or share feedback directly with our engineering team on numzyra.com.',
      },
      terms: {
        title: 'Terms of Service – Free Online Calculator Usage | Numzyra',
        description:
          'Review Numzyra Terms of Service governing free client-side calculators, PDF exports, educational estimates, and intellectual property across numzyra.com.',
      },
      disclaimer: {
        title: 'Financial & Health Disclaimer – Educational Tools | Numzyra',
        description:
          'Read the Numzyra financial, loan EMI, and health body composition disclaimer. All calculators provide automated educational estimates for free with no sign-up.',
      },
      cookie: {
        title: 'Cookie Policy – Local Storage & Ad Preferences | Numzyra',
        description:
          'Learn how Numzyra uses localStorage for saved history and favorites versus third-party analytics and Google advertising cookies across numzyra.com.',
      },
      editorial: {
        title: 'Editorial Policy – Formula Verification Standards | Numzyra',
        description:
          'See how Numzyra verifies mathematical, financial, and health calculator formulas against clinical and statutory standards before publishing on numzyra.com.',
      },
      affiliate: {
        title: 'Affiliate & Advertising Disclosure – Free Info | Numzyra',
        description:
          'Read the Numzyra Affiliate and Advertising Disclosure explaining how free client-side calculators remain 100% free with zero registration walls or paywalls.',
      },
    };
    const metaInfo = standaloneMetaMap[p.key] || {
      title: `${p.title} | Numzyra`,
      description: `Read ${p.title} on Numzyra—free 100% client-side calculators for finance, health, math, and everyday utilities. No sign-up.`,
    };
    const canonicalUrl = `https://numzyra.com/${p.slug}`;
    return {
      title: { absolute: metaInfo.title },
      description: metaInfo.description,
      alternates: { canonical: canonicalUrl },
      openGraph: {
        siteName: 'Numzyra',
        type: 'website',
        title: metaInfo.title,
        description: metaInfo.description,
        url: canonicalUrl,
        images: ['/assets/numzyra-logo-full.jpg'],
      },
      twitter: {
        card: 'summary_large_image',
        title: metaInfo.title,
        description: metaInfo.description,
        images: ['/assets/numzyra-logo-full.jpg'],
      },
    };
  }

  const normalized = normalizeSuiteKey(category);
  const isUtilityHub = lower === 'utility' || lower === 'utilities';
  const isHubAlias = lower === 'calc' || lower === 'calculator' || lower === 'calculators' || lower === 'all';
  const canonicalSuitePaths = {
    financial: '/financial',
    fitness: '/fitness',
    math: '/math',
    other: isUtilityHub ? '/utility' : '/other',
    standard: '/standard-calculator',
  };
  const titles = {
    financial: 'Financial Calculators – Free Loan, Tax & SIP | Numzyra',
    fitness: 'Health & Fitness Calculators – Free Body Tools | Numzyra',
    math: 'Math Solvers & Calculators – Free Online Tools | Numzyra',
    other: 'Everyday & Measurement Calculators – Free Tools | Numzyra',
    utility: 'GPA, Grade & Utility Calculators – Free Online | Numzyra',
    standard: 'Standard & Scientific Calculators – Free Online | Numzyra',
  };
  const suiteDescs = {
    financial:
      'Calculate loan EMI, in-hand salary, inflation, HELOC, SIP & ROI instantly with Numzyra’s free financial tools. Step-by-step charts—fast, accurate, no sign-up.',
    fitness:
      'Compute body fat %, daily protein, BSA, ovulation & pregnancy targets instantly with Numzyra’s free health tools. Clinical formulas—fast, accurate, no sign-up.',
    math:
      'Solve percentage, slope, factors, LCM, GCF, area & triangle equations instantly with Numzyra’s free math solvers. Steps & graphs—fast, accurate, no sign-up.',
    other:
      'Estimate trip fuel cost, business mileage, stair code risers, gravel yards & density instantly with Numzyra’s free tools. Clear formulas—fast, accurate, no sign-up.',
    utility:
      'Calculate college GPA, weighted class grades & exact bra sizes instantly with Numzyra’s free academic and personal utility tools—fast, accurate, no sign-up.',
    standard:
      'Use Numzyra’s free online Standard and Scientific calculators with trig, logs, memory keys & tape. Instant client-side math—fast, accurate, no sign-up.',
  };

  const suiteKey = isUtilityHub ? 'utility' : normalized;
  const suiteTitle = titles[suiteKey] || 'Numzyra: Free Online Calculators – Finance, Health & Math';
  const suiteDesc = suiteDescs[suiteKey] || 'Use 45+ free online calculators for finance, health, math, and daily utilities. Get instant, accurate results with step-by-step formulas—100% private, no sign-up.';
  const suitePath = isHubAlias ? '/' : (canonicalSuitePaths[normalized] || `/${category}`);
  const suiteUrl = suitePath === '/' ? 'https://numzyra.com/' : `https://numzyra.com${suitePath}`;

  return {
    title: { absolute: suiteTitle },
    description: suiteDesc,
    alternates: { canonical: suiteUrl },
    openGraph: {
      siteName: 'Numzyra',
      type: 'website',
      title: suiteTitle,
      description: suiteDesc,
      url: suiteUrl,
      images: ['/assets/numzyra-logo-full.jpg'],
    },
    twitter: {
      card: 'summary_large_image',
      title: suiteTitle,
      description: suiteDesc,
      images: ['/assets/numzyra-logo-full.jpg'],
    },
  };
}

export default function CategoryPage({ params }) {
  const { category } = params;
  const html = getAppHtml(category);

  const lower = (category || '').toLowerCase();
  const singleCalc = resolveSingleCalc(category);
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
    "name": "About Numzyra • Free Modern Online Calculator Suite (45+ Tools)",
    "url": "https://numzyra.com/about",
    "description": "Numzyra is a privacy-first modern online calculator studio offering 45+ free online calculator suite tools across finance, health, math, daily utilities, and scientific computation.",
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

