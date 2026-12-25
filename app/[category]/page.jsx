import { getAppHtml } from '@/lib/template';
import { getAllSingleSegmentParams, getCalc, STANDALONE_PAGES, normalizeSuiteKey } from '@/lib/registry';
import OmniCalcClient from '@/components/OmniCalcClient';
import { buildCalculatorPageSchemas, buildCategoryHubSchemas, CATEGORY_HUB_META, getCalculatorSeo } from '@/lib/calculator-seo';
import {
  SLOPE_SEO_META,
  SLOPE_SOFTWARE_SCHEMA,
  SLOPE_FAQ_SCHEMA,
  SLOPE_BREADCRUMB_SCHEMA,
} from '@/lib/slope-guide';

export async function generateStaticParams() {
  const allParams = getAllSingleSegmentParams();
  return allParams.map(category => ({ category }));
}

export async function generateMetadata({ params }) {
  const { category } = await params;
  const lower = (category || '').toLowerCase();

    if (lower === 'body-fat-calculator' || lower === 'body-fat' || lower === 'bf' || lower === 'body-fat-percentage') {
    return {
      title: 'Body Fat Calculator – Free US Navy & BMI Fat % Estimator',
      description: 'Calculate your body fat percentage, fat mass, and lean body mass instantly with our free Body Fat Calculator using the U.S. Navy tape method and BMI formula.',
      keywords: [
        'body fat calculator',
        'body fat percentage calculator',
        'us navy body fat calculator',
        'body fat calculator men',
        'body fat calculator women',
        'lean body mass calculator'
      ],
      alternates: {
        canonical: 'https://numzyra.com/fitness/body-fat-calculator',
      },
      openGraph: {
        siteName: 'Numzyra',
        title: 'Body Fat Calculator – Free US Navy & BMI Fat % Estimator',
        description: 'Calculate your body fat percentage, fat mass, and lean body mass instantly with our free Body Fat Calculator using the U.S. Navy tape method and BMI formula.',
        url: 'https://numzyra.com/fitness/body-fat-calculator',
        type: 'website',
      },
      twitter: {
        card: 'summary_large_image',
        title: 'Body Fat Calculator – Free US Navy & BMI Fat % Estimator',
        description: 'Calculate your body fat percentage, fat mass, and lean body mass instantly with our free Body Fat Calculator using the U.S. Navy tape method and BMI formula.',
        keywords: [
          'body fat calculator',
          'body fat percentage calculator',
          'us navy body fat calculator',
          'body fat calculator men',
          'body fat calculator women',
          'lean body mass calculator'
        ],
      },
    };
  }

if (lower === 'scientific' || lower === 'sci' || lower === 'scientific-calculator') {
    const sciTitle = 'Scientific Keypad Calculator – Trig, Log & History | Numzyra';
    const sciDesc = 'High-precision interactive scientific calculator keypad with trigonometry, logarithms, powers, and full evaluation history.';
    return {
      title: { absolute: sciTitle },
      description: sciDesc,
      alternates: { canonical: 'https://numzyra.com/scientific' },
      openGraph: {
        siteName: 'Numzyra',
        type: 'website',
        title: sciTitle,
        description: sciDesc,
        url: 'https://numzyra.com/scientific',
        images: ['/assets/numzyra-logo-full.jpg'],
      },
      twitter: {
        card: 'summary_large_image',
        title: sciTitle,
        description: sciDesc,
        images: ['/assets/numzyra-logo-full.jpg'],
      },
    };
  }

  if (lower === 'standard' || lower === 'standard-calculator') {
    const stdDesc = 'Free online standard 4-function calculator with memory keys (M+, M-, MR, MC), keyboard input, instant history tape, and 100% private local calculations.';
    return {
      title: 'Standard Calculator',
      description: stdDesc,
      alternates: { canonical: 'https://numzyra.com/standard-calculator' },
      openGraph: {
        siteName: 'Numzyra',
        type: 'website',
        title: 'Standard Calculator | Numzyra',
        description: stdDesc,
        url: 'https://numzyra.com/standard-calculator',
      },
      twitter: {
        card: 'summary_large_image',
        title: 'Standard Calculator | Numzyra',
        description: stdDesc,
      },
    };
  }

  if (STANDALONE_PAGES[category]) {
    const p = STANDALONE_PAGES[category];
    const policyCanonical = `https://numzyra.com/${p.slug}`;
    const wrapPolicyMeta = (meta) => ({
      ...meta,
      openGraph: {
        siteName: 'Numzyra',
        type: 'website',
        title: typeof meta.title === 'object' ? meta.title.absolute : `${meta.title} | Numzyra`,
        description: meta.description,
        url: meta.alternates?.canonical || policyCanonical,
        images: ['/assets/numzyra-logo-full.jpg'],
      },
      twitter: {
        card: 'summary_large_image',
        title: typeof meta.title === 'object' ? meta.title.absolute : `${meta.title} | Numzyra`,
        description: meta.description,
        images: ['/assets/numzyra-logo-full.jpg'],
      },
    });
    if (p.key === 'about') {
      return wrapPolicyMeta({
        title: { absolute: 'About Numzyra • Free Modern Online Calculator Suite (45+ Tools)' },
        description: 'Privacy-first online calculator suite with 45+ free tools across finance, health, math, and daily utilities—100% client-side with zero data tracking.',
        keywords: ['free online calculator suite', 'privacy-first calculator', 'modern online calculator', 'client-side calculator'],
        alternates: { canonical: 'https://numzyra.com/about' },
      });
    }
    if (p.key === 'privacy') {
      return wrapPolicyMeta({
        title: { absolute: 'Privacy Policy • Numzyra' },
        description: 'Privacy Policy for Numzyra: 100% client-side browser processing, localStorage preferences disclosure, and Google AdSense & cookie compliance.',
        alternates: { canonical: 'https://numzyra.com/privacy-policy' },
      });
    }
    if (p.key === 'methodology') {
      return wrapPolicyMeta({
        title: { absolute: 'Formula & Accuracy Standards • Verified Calculator Math | Numzyra' },
        description: 'Explore Numzyra’s verified formulas across finance, health, and math—including reducing-balance EMI, US Navy body fat, IOM targets, and IEEE 754 precision.',
        keywords: ['accurate online calculator formulas', 'verified financial calculator math', 'US Navy body fat & EMI formula standards', 'IEEE 754 calculator precision'],
        alternates: { canonical: 'https://numzyra.com/methodology' },
      });
    }
    if (p.key === 'security') {
      return wrapPolicyMeta({
        title: { absolute: 'Security Architecture • Client-Side Browser Calculator | Numzyra' },
        description: 'Zero-server, zero-telemetry calculator architecture. Every Numzyra calculation runs strictly inside your browser with no personal data stored remotely.',
        keywords: ['client-side browser calculator', 'private financial calculator no data stored', 'zero telemetry online calculator', 'local browser sandbox calculator'],
        alternates: { canonical: 'https://numzyra.com/security' },
      });
    }
    if (p.key === 'contact') {
      return wrapPolicyMeta({
        title: { absolute: 'Contact & Tool Requests • Numzyra Support' },
        description: 'Contact Numzyra support to request a custom calculator, report formula bugs, or share free online calculator feedback with our engineering studio.',
        keywords: ['request a custom calculator', 'Numzyra support', 'free online calculator feedback', 'report calculator bug'],
        alternates: { canonical: 'https://numzyra.com/contact' },
      });
    }
    if (p.key === 'terms') {
      return wrapPolicyMeta({
        title: { absolute: 'Terms of Service • Numzyra' },
        description: 'Read Numzyra’s terms of service governing our free client-side calculators, PDF exports, educational disclaimers, and acceptable site usage policies.',
        keywords: ['Numzyra terms of service', 'free online calculator usage terms', 'Numzyra legal compliance', 'client-side calculator terms'],
        alternates: { canonical: 'https://numzyra.com/terms' },
      });
    }
    if (p.key === 'disclaimer') {
      return wrapPolicyMeta({
        title: { absolute: 'Financial & Medical Disclaimer • Numzyra' },
        description: 'Important financial, loan EMI, tax, and health calculator disclaimer. Numzyra provides automated educational estimates, not professional or medical advice.',
        keywords: ['financial calculator disclaimer', 'BMI and body fat medical disclaimer', 'loan EMI estimate disclaimer', 'YMYL calculator disclaimer'],
        alternates: { canonical: 'https://numzyra.com/disclaimer' },
      });
    }
    if (p.key === 'cookie') {
      return wrapPolicyMeta({
        title: { absolute: 'Cookie Policy • Numzyra' },
        description: 'Numzyra cookie policy explaining localStorage calculation history and favorites on your device versus Google AdSense advertising cookies and how to opt out.',
        keywords: ['Numzyra cookie policy', 'localStorage calculation history', 'Google AdSense advertising cookies', 'DoubleClick DART opt out'],
        alternates: { canonical: 'https://numzyra.com/cookie-policy' },
      });
    }
    const descMap = {
      methodology: 'Detailed breakdown of audited formulas used across Numzyra: reducing-balance amortization, US Navy body composition, IOM guidelines, MoSPI CPI, and IEEE 754 precision.',
      contact: 'Contact Numzyra for support, bug reports, or custom calculator feature requests.',
      terms: 'Terms of Service governing usage, intellectual property, and limitations of liability on Numzyra.',
      disclaimer: 'Financial, tax, loan, and medical/health disclaimer for Numzyra calculators.',
      cookie: 'Cookie Policy explaining client-side localStorage preferences versus third-party analytics and advertising cookies.',
      editorial: 'Numzyra’s editorial policy explaining formula verification, independent accuracy reviews, transparent updates, and correction standards across all tools.',
      affiliate: 'Numzyra’s affiliate disclosure explaining how our free calculators remain independent, how ad placements work, and our zero-paid-bias policy.',
    };
    return wrapPolicyMeta({
      title: p.title,
      description: descMap[p.key] || `${p.title} for Numzyra.`,
      alternates: { canonical: policyCanonical },
    });
  }

  const calc = getCalc(category);
  if (calc?.id === 'sec-factor-calc' || lower === 'factor-calculator' || lower === 'factor' || lower === 'factors' || lower === 'prime-factors' || lower === 'divisors') {
    const factorTitle = 'Factor Calculator – Divisors, Pairs & Tree | Numzyra';
    const factorDesc = 'Free Factor Calculator to instantly find all positive and negative factors, factor pairs, prime factorization, visual factor tree, and divisor count formulas.';
    return {
      title: {
        absolute: factorTitle,
      },
      description: factorDesc,
      keywords: [
        'factor calculator',
        'factoring calculator',
        'find all factors of a number',
        'factor pairs calculator',
        'prime factorization calculator',
        'factor tree calculator',
        'all divisors calculator',
        'positive and negative factors',
        'divisor count formula',
      ],
      alternates: {
        canonical: 'https://numzyra.com/math/factor-calculator',
      },
      openGraph: {
        siteName: 'Numzyra',
        type: 'website',
        title: factorTitle,
        description: factorDesc,
        url: 'https://numzyra.com/math/factor-calculator',
        images: ['/assets/numzyra-logo-full.jpg'],
      },
      twitter: {
        card: 'summary_large_image',
        title: factorTitle,
        description: factorDesc,
        images: ['/assets/numzyra-logo-full.jpg'],
      },
    };
  }

  if (calc?.id === 'sec-slope-calc' || lower === 'slope-calculator' || lower === 'slope' || lower === 'gradient' || lower === 'slope-intercept-calculator') {
    return {
      title: {
        absolute: SLOPE_SEO_META.title,
      },
      description: SLOPE_SEO_META.description,
      keywords: [...SLOPE_SEO_META.keywords],
      alternates: {
        canonical: SLOPE_SEO_META.canonical,
      },
      openGraph: {
        siteName: 'Numzyra',
        type: 'website',
        title: SLOPE_SEO_META.title,
        description: SLOPE_SEO_META.description,
        url: SLOPE_SEO_META.canonical,
        images: ['/assets/numzyra-logo-full.jpg'],
      },
      twitter: {
        card: 'summary_large_image',
        title: SLOPE_SEO_META.title,
        description: SLOPE_SEO_META.description,
        images: ['/assets/numzyra-logo-full.jpg'],
      },
    };
  }

  if (calc) {
    const calcSeo = getCalculatorSeo(calc);
    const calcCanonical = calcSeo?.canonicalPath || (calc.cat === 'standard'
      ? (calc.id === 'box-sci-mode' ? '/scientific' : '/standard-calculator')
      : `/${calc.cat}/${calc.slug}`);
    const calcTitle = calcSeo?.title || calc.title;
    const calcDesc = calcSeo?.description || `Use the free, interactive ${calc.title} on Numzyra - 100% client-side precision calculations and instant results.`;
    return {
      title: calcTitle,
      description: calcDesc,
      ...(calc.keywords ? { keywords: calc.keywords } : {}),
      alternates: { canonical: `https://numzyra.com${calcCanonical}` },
      openGraph: {
        siteName: 'Numzyra',
        type: 'website',
        title: `${calcTitle} | Numzyra`,
        description: calcDesc,
        url: `https://numzyra.com${calcCanonical}`,
        images: ['/assets/numzyra-logo-full.jpg'],
      },
      twitter: {
        card: 'summary_large_image',
        title: `${calcTitle} | Numzyra`,
        description: calcDesc,
        images: ['/assets/numzyra-logo-full.jpg'],
      },
    };
  }

  const normalized = normalizeSuiteKey(category);
  const hubMeta = CATEGORY_HUB_META[normalized];
  if (hubMeta) {
    const hubCanonical = `https://numzyra.com/${hubMeta.slug}`;
    return {
      title: { absolute: hubMeta.title },
      description: hubMeta.description,
      alternates: { canonical: hubCanonical },
      openGraph: {
        siteName: 'Numzyra',
        type: 'website',
        title: hubMeta.title,
        description: hubMeta.description,
        url: hubCanonical,
        images: ['/assets/numzyra-logo-full.jpg'],
      },
      twitter: {
        card: 'summary_large_image',
        title: hubMeta.title,
        description: hubMeta.description,
        images: ['/assets/numzyra-logo-full.jpg'],
      },
    };
  }

  return {
    title: { absolute: 'Numzyra — Free Online Financial, Health & Math Calculators' },
    description: 'Free 100% client-side calculators on Numzyra.',
    alternates: { canonical: 'https://numzyra.com/' },
  };
}

export default async function CategoryPage({ params }) {
  const { category } = await params;
  const html = getAppHtml(category);
  
  const lower = (category || '').toLowerCase();
  const singleCalc = getCalc(category) || (
    (lower === 'scientific' || lower === 'sci' || lower === 'scientific-calculator') ? getCalc('standard', 'scientific-calculator')
    : (lower === 'standard' || lower === 'standard-calculator') ? getCalc('standard', 'standard-calculator')
    : null
  );
  const isBf = lower === 'body-fat-calculator' || lower === 'body-fat' || lower === 'bf' || lower === 'body-fat-percentage';
  const isSlope = singleCalc?.id === 'sec-slope-calc' || lower === 'slope-calculator' || lower === 'slope' || lower === 'gradient' || lower === 'slope-intercept-calculator';
  const isAbout = lower === 'about' || lower === 'about-us';
  const isMethodology = lower === 'methodology' || lower === 'formula-standards';
  const singleCalcSchemas = singleCalc && !isBf && !isSlope ? buildCalculatorPageSchemas(singleCalc) : null;
  const normalizedHub = normalizeSuiteKey(category);
  const hubSchemas = !singleCalc && !STANDALONE_PAGES[category] ? buildCategoryHubSchemas(normalizedHub) : null;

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

  const bfSoftwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Body Fat Calculator – US Navy & BMI Fat % Estimator",
    "url": "https://numzyra.com/fitness/body-fat-calculator",
    "operatingSystem": "Any",
    "applicationCategory": "HealthApplication",
    "description": "Calculate your body fat percentage, fat mass, and lean body mass instantly with our free Body Fat Calculator using the U.S. Navy tape method and BMI formula.",
    "keywords": "body fat calculator, body fat percentage calculator, us navy body fat calculator, body fat calculator men, body fat calculator women, lean body mass calculator",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    }
  };

  const bfFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How accurate is the U.S. Navy body fat calculator?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The U.S. Navy body fat calculator is clinically proven to have an error margin of approximately ±3% to ±4% compared to dual-energy X-ray absorptiometry (DEXA) scans and hydrostatic underwater weighing. Developed by researchers Hodgdon and Beckett at the Naval Health Research Center, it is widely utilized across military branches, police academies, and collegiate athletic programs due to its outstanding balance of high mathematical accuracy, low cost, and reproducibility without clinical equipment."
        }
      },
      {
        "@type": "Question",
        "name": "What is a healthy body fat percentage for men and women?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "According to the American Council on Exercise (ACE), a healthy body fat range for adult men is 14% to 24% (with 6% to 13% for athletes, and 14% to 17% for general fitness enthusiasts). For adult women, the healthy range is 21% to 31% (with 14% to 20% for athletes, and 21% to 24% for fitness enthusiasts). Women require higher essential adipose levels (10% to 13%) than men (2% to 5%) to support hormonal equilibrium, menstrual regularity, and reproductive health."
        }
      },
      {
        "@type": "Question",
        "name": "How do I calculate lean body mass from body fat percentage?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "In this lean body mass calculator, lean body mass (LBM) is calculated by multiplying your total body weight by your body fat percentage to find fat mass, then subtracting that fat mass from total body weight: Fat Mass = Total Weight × (Body Fat % / 100) and Lean Body Mass = Total Weight − Fat Mass. Lean body mass accounts for skeletal muscle, bone density, organs, blood volume, and intracellular water."
        }
      },
      {
        "@type": "Question",
        "name": "Why is body fat percentage more useful than BMI alone?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Body Mass Index (BMI) evaluates only gross weight relative to stature squared (kg/m²). It completely fails to differentiate between adipose tissue and lean skeletal muscle. For example, athletes and weightlifters with low body fat (10%) are routinely flagged as 'obese' under BMI tables. Conversely, sedentary individuals with 'normal' BMI may suffer from 'sarcopenic obesity' (normal weight but excessive visceral fat and depleted muscle mass). Tracking body fat percentage ensures you are burning body fat rather than sacrificing precious metabolic muscle tissue during weight loss."
        }
      }
    ]
  };

  const bfBreadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://numzyra.com/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Health & Fitness Calculators",
        "item": "https://numzyra.com/fitness"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Body Fat Calculator",
        "item": "https://numzyra.com/fitness/body-fat-calculator"
      }
    ]
  };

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
      {hubSchemas && (
        <>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(hubSchemas.collectionSchema) }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(hubSchemas.breadcrumbSchema) }}
          />
        </>
      )}
      {singleCalcSchemas && (
        <>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(singleCalcSchemas.softwareSchema) }}
          />
          {singleCalcSchemas.faqSchema && (
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(singleCalcSchemas.faqSchema) }}
            />
          )}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(singleCalcSchemas.breadcrumbSchema) }}
          />
        </>
      )}
      {isBf && (
        <>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(bfSoftwareSchema) }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(bfFaqSchema) }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(bfBreadcrumbSchema) }}
          />
        </>
      )}
      {isSlope && (
        <>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(SLOPE_SOFTWARE_SCHEMA) }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(SLOPE_FAQ_SCHEMA) }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(SLOPE_BREADCRUMB_SCHEMA) }}
          />
        </>
      )}
      <div id="omnicalc-app-root" dangerouslySetInnerHTML={{ __html: html }} suppressHydrationWarning />
      <OmniCalcClient />
    </>
  );
}

