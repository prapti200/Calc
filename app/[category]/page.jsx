import { getAppHtml } from '@/lib/template';
import { getAllSingleSegmentParams, getCalc, STANDALONE_PAGES, normalizeSuiteKey } from '@/lib/registry';
import OmniCalcClient from '@/components/OmniCalcClient';
import { buildCalculatorPageSchemas, getCalculatorSeo } from '@/lib/calculator-seo';

export async function generateStaticParams() {
  const allParams = getAllSingleSegmentParams();
  return allParams.map(category => ({ category }));
}

export async function generateMetadata({ params }) {
  const { category } = params;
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
    const sciDesc = 'High-precision interactive scientific calculator with trigonometry, logarithms, powers, and full evaluation history.';
    return {
      title: 'Scientific Calculator',
      description: sciDesc,
      alternates: { canonical: 'https://numzyra.com/scientific' },
      openGraph: {
        siteName: 'Numzyra',
        type: 'website',
        title: 'Scientific Calculator | Numzyra',
        description: sciDesc,
        url: 'https://numzyra.com/scientific',
      },
      twitter: {
        card: 'summary_large_image',
        title: 'Scientific Calculator | Numzyra',
        description: sciDesc,
      },
    };
  }

  if (lower === 'standard' || lower === 'standard-calculator') {
    const stdDesc = 'Clean, responsive standard 4-function calculator with active memory registers.';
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
    if (p.key === 'about') {
      return {
        title: { absolute: 'About Numzyra • Free Modern Online Calculator Suite (45+ Tools)' },
        description: 'Numzyra is a privacy-first modern online calculator studio offering 45+ free online calculator suite tools across finance, health, math, daily utilities, and scientific calculations.',
        keywords: ['free online calculator suite', 'privacy-first calculator', 'modern online calculator', 'client-side calculator'],
        alternates: { canonical: `https://numzyra.com/${p.slug}` },
      };
    }
    if (p.key === 'privacy') {
      return {
        title: { absolute: 'Privacy Policy • Numzyra' },
        description: 'Privacy Policy for Numzyra: 100% client-side browser processing, localStorage preferences disclosure, and Google AdSense & cookie compliance.',
        alternates: { canonical: 'https://numzyra.com/privacy-policy' },
      };
    }
    if (p.key === 'methodology') {
      return {
        title: { absolute: 'Formula & Accuracy Standards • Verified Calculator Math | Numzyra' },
        description: 'Explore accurate online calculator formulas and verified financial calculator math on Numzyra, including US Navy body fat & EMI formula standards, IOM clinical targets, and IEEE 754 precision.',
        keywords: ['accurate online calculator formulas', 'verified financial calculator math', 'US Navy body fat & EMI formula standards', 'IEEE 754 calculator precision'],
        alternates: { canonical: 'https://numzyra.com/methodology' },
      };
    }
    if (p.key === 'security') {
      return {
        title: { absolute: 'Security Architecture • Client-Side Browser Calculator | Numzyra' },
        description: 'Zero-server, zero telemetry online calculator architecture. Numzyra is a client-side browser calculator and private financial calculator with no data stored on remote servers.',
        keywords: ['client-side browser calculator', 'private financial calculator no data stored', 'zero telemetry online calculator', 'local browser sandbox calculator'],
        alternates: { canonical: 'https://numzyra.com/security' },
      };
    }
    if (p.key === 'contact') {
      return {
        title: { absolute: 'Contact & Tool Requests • Numzyra Support' },
        description: 'Contact Numzyra support to request a custom calculator, report formula bugs, or share free online calculator feedback with our engineering studio.',
        keywords: ['request a custom calculator', 'Numzyra support', 'free online calculator feedback', 'report calculator bug'],
        alternates: { canonical: 'https://numzyra.com/contact' },
      };
    }
    if (p.key === 'terms') {
      return {
        title: { absolute: 'Terms of Service • Numzyra' },
        description: 'Review Numzyra terms of service and free online calculator usage terms governing client-side tools, PDF exports, disclaimers, intellectual property, and AdSense compliance.',
        keywords: ['Numzyra terms of service', 'free online calculator usage terms', 'Numzyra legal compliance', 'client-side calculator terms'],
        alternates: { canonical: 'https://numzyra.com/terms' },
      };
    }
    if (p.key === 'disclaimer') {
      return {
        title: { absolute: 'Financial & Medical Disclaimer • Numzyra' },
        description: 'Important financial calculator disclaimer, loan EMI estimate disclaimer, and BMI and body fat medical disclaimer. Numzyra provides automated educational mathematical estimates only.',
        keywords: ['financial calculator disclaimer', 'BMI and body fat medical disclaimer', 'loan EMI estimate disclaimer', 'YMYL calculator disclaimer'],
        alternates: { canonical: 'https://numzyra.com/disclaimer' },
      };
    }
    if (p.key === 'cookie') {
      return {
        title: { absolute: 'Cookie Policy • Numzyra' },
        description: 'Numzyra cookie policy explaining localStorage calculation history and favorites on your device versus Google AdSense advertising cookies and how to opt out.',
        keywords: ['Numzyra cookie policy', 'localStorage calculation history', 'Google AdSense advertising cookies', 'DoubleClick DART opt out'],
        alternates: { canonical: 'https://numzyra.com/cookie-policy' },
      };
    }
    const descMap = {
      methodology: 'Detailed breakdown of audited formulas used across Numzyra: reducing-balance amortization, US Navy body composition, IOM guidelines, MoSPI CPI, and IEEE 754 precision.',
      contact: 'Contact Numzyra for support, bug reports, or custom calculator feature requests.',
      terms: 'Terms of Service governing usage, intellectual property, and limitations of liability on Numzyra.',
      disclaimer: 'Financial, tax, loan, and medical/health disclaimer for Numzyra calculators.',
      cookie: 'Cookie Policy explaining client-side localStorage preferences versus third-party analytics and advertising cookies.',
    };
    return {
      title: p.title,
      description: descMap[p.key] || `${p.title} for Numzyra.`,
      alternates: { canonical: `https://numzyra.com/${p.slug}` },
    };
  }

  const calc = getCalc(category);
  if (calc) {
    const calcSeo = getCalculatorSeo(calc);
    const calcCanonical = calcSeo?.canonicalPath || (calc.cat === 'standard'
      ? (calc.id === 'box-sci-mode' ? '/scientific' : '/standard-calculator')
      : `/${calc.cat}/${calc.slug}`);
    const calcDesc = calcSeo?.description || `Use the free, interactive ${calc.title} on Numzyra - 100% client-side precision calculations and instant results.`;
    return {
      title: calc.title,
      description: calcDesc,
      ...(calc.keywords ? { keywords: calc.keywords } : {}),
      alternates: { canonical: `https://numzyra.com${calcCanonical}` },
      openGraph: {
        siteName: 'Numzyra',
        type: 'website',
        title: `${calc.title} | Numzyra`,
        description: calcDesc,
        url: `https://numzyra.com${calcCanonical}`,
      },
      twitter: {
        card: 'summary_large_image',
        title: `${calc.title} | Numzyra`,
        description: calcDesc,
      },
    };
  }

  const normalized = normalizeSuiteKey(category);

  if (normalized === 'fitness') {
    const fitTitle = 'Health & Fitness Calculators – Free BMI, Calorie, BMR & Body Fat Tools | Numzyra';
    const fitDesc = 'Explore free, accurate Health and Fitness Calculators on Numzyra—including BMI Calculator, Calorie Calculator, BMR, TDEE, Body Fat, Ideal Weight, and Pregnancy tools. Instant, 100% private client-side results.';
    const fitCanonical = `https://numzyra.com/${category}`;
    return {
      title: {
        absolute: fitTitle,
      },
      description: fitDesc,
      keywords: [
        'health and fitness calculators',
        'bmi calculator',
        'calorie calculator',
        'bmr calculator',
        'tdee calculator',
        'body fat percentage calculator',
        'ideal weight calculator',
        'pregnancy calculator',
      ],
      alternates: { canonical: fitCanonical },
      openGraph: {
        siteName: 'Numzyra',
        type: 'website',
        title: fitTitle,
        description: fitDesc,
        url: fitCanonical,
      },
      twitter: {
        card: 'summary_large_image',
        title: fitTitle,
        description: fitDesc,
      },
    };
  }

  const titles = {
    financial: 'Financial Calculators Suite',
    fitness: 'Health & Fitness Calculators Suite',
    math: 'Math & Algebra Solvers',
    other: 'Daily Utilities & Tools',
    standard: 'Standard & Scientific Calculator',
  };
  const suiteDescs = {
    financial: 'Free client-side financial calculators for Loan EMI, In-Hand Salary, HELOC, Inflation, SIP, ROI, and Price Discounts.',
    fitness: 'Free health and body composition calculators including US Navy Body Fat, Protein Intake, BSA, Ovulation, and Pregnancy Weight Gain.',
    math: '22 interactive math and geometry solvers for percentages, statistics, logs, roots, GCD/LCM, volume, area, and triangles.',
    other: 'Everyday utility calculators for GPA, Final Grade, Bra Size, Fuel Cost, Mileage, Staircases, Gravel, and Density.',
    standard: 'Precision scientific and standard keypads with history tape, memory registers, and keyboard support.',
  };

  return {
    title: titles[normalized] || { absolute: 'Numzyra — Free Online Financial, Health & Math Calculators' },
    description: suiteDescs[normalized] || 'Free 100% client-side calculators on Numzyra.',
    alternates: { canonical: `https://numzyra.com/${category}` },
    openGraph: {
      siteName: 'Numzyra',
      type: 'website',
      url: `https://numzyra.com/${category}`,
    },
  };
}

export default function CategoryPage({ params }) {
  const { category } = params;
  const html = getAppHtml(category);
  
  const lower = (category || '').toLowerCase();
  const singleCalc = getCalc(category) || (
    (lower === 'scientific' || lower === 'sci' || lower === 'scientific-calculator') ? getCalc('standard', 'scientific-calculator')
    : (lower === 'standard' || lower === 'standard-calculator') ? getCalc('standard', 'standard-calculator')
    : null
  );
  const isBf = lower === 'body-fat-calculator' || lower === 'body-fat' || lower === 'bf' || lower === 'body-fat-percentage';
  const isAbout = lower === 'about' || lower === 'about-us';
  const isMethodology = lower === 'methodology' || lower === 'formula-standards';
  const isHealthHub = !singleCalc && !isBf && normalizeSuiteKey(category) === 'fitness';
  const singleCalcSchemas = singleCalc && !isBf ? buildCalculatorPageSchemas(singleCalc) : null;

  const healthHubCollectionSchema = isHealthHub ? {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Health & Fitness Calculators – Free BMI, Calorie, BMR & Body Fat Tools",
    "url": `https://numzyra.com/${lower}`,
    "description": "Explore free, accurate Health and Fitness Calculators on Numzyra—including BMI Calculator, Calorie Calculator, BMR, TDEE, Body Fat, Ideal Weight, and Pregnancy tools.",
    "mainEntity": {
      "@type": "ItemList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Body Fat Calculator (US Navy & BMI)", "url": "https://numzyra.com/health-fitness/body-fat-calculator" },
        { "@type": "ListItem", "position": 2, "name": "Body Surface Area (BSA) Calculator", "url": "https://numzyra.com/health-fitness/bsa-calculator" },
        { "@type": "ListItem", "position": 3, "name": "Macro & Protein Intake Calculator", "url": "https://numzyra.com/health-fitness/protein-calculator" },
        { "@type": "ListItem", "position": 4, "name": "Pregnancy Due Date & Weight Gain Calculator", "url": "https://numzyra.com/health-fitness/pregnancy-weight-gain-calculator" },
        { "@type": "ListItem", "position": 5, "name": "Ovulation & Fertility Calculator", "url": "https://numzyra.com/health-fitness/ovulation-calculator" },
        { "@type": "ListItem", "position": 6, "name": "Period Calculator", "url": "https://numzyra.com/health-fitness/period-calculator" }
      ]
    }
  } : null;

  const healthHubBreadcrumbSchema = isHealthHub ? {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://numzyra.com/" },
      { "@type": "ListItem", "position": 2, "name": "Health & Fitness Calculators", "item": `https://numzyra.com/${lower}` }
    ]
  } : null;

  const healthHubFaqSchema = isHealthHub ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Which is better for tracking fitness: BMI or Body Fat Percentage?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Body fat percentage is far better for tracking active fitness progress because it separates fat mass from skeletal muscle, whereas BMI measures only total weight relative to height squared."
        }
      },
      {
        "@type": "Question",
        "name": "How do BMR and TDEE calculators differ when planning weight loss?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "BMR estimates the calories your body burns at complete bed rest, while TDEE multiplies BMR by your activity multiplier (1.2 to 1.9). Always subtract your weight-loss deficit from TDEE rather than dropping below BMR."
        }
      },
      {
        "@type": "Question",
        "name": "Are Numzyra’s health and fitness calculators accurate for both men and women?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Every formula—including Mifflin-St Jeor BMR (+5 vs. -161), US Navy body fat, and Devine ideal weight—applies sex-specific clinical constants calibrated for both men and women."
        }
      },
      {
        "@type": "Question",
        "name": "Does Numzyra store my weight, height, or health measurements?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No. Numzyra executes 100% locally in your browser with zero server tracking, ensuring your weight, height, body measurements, and cycle dates never leave your device."
        }
      },
      {
        "@type": "Question",
        "name": "Can I switch between Metric (kg/cm) and US/Imperial (lbs/ft-in) units?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. All health calculators on Numzyra support instant switching between Metric (kg, cm, liters) and US/Imperial (lbs, inches, oz) units with automatic mathematical conversion."
        }
      }
    ]
  } : null;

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
      {isHealthHub && (
        <>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(healthHubCollectionSchema) }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(healthHubBreadcrumbSchema) }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(healthHubFaqSchema) }}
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
      <div id="omnicalc-app-root" dangerouslySetInnerHTML={{ __html: html }} suppressHydrationWarning />
      <OmniCalcClient />
    </>
  );
}

