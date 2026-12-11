import { getAppHtml } from '@/lib/template';
import { getAllSingleSegmentParams, getCalc, STANDALONE_PAGES, normalizeSuiteKey } from '@/lib/registry';
import OmniCalcClient from '@/components/OmniCalcClient';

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
        canonical: '/body-fat-calculator',
      },
      openGraph: {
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
        url: '/body-fat-calculator',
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
    return {
      title: 'Scientific Calculator | CALC• Modern Calculator',
      description: 'High-precision interactive scientific calculator with trigonometry, logarithms, powers, and full evaluation history.',
      alternates: { canonical: '/scientific' },
      openGraph: { url: '/scientific' },
    };
  }

  if (lower === 'standard' || lower === 'standard-calculator') {
    return {
      title: 'Standard Calculator | CALC• Modern Calculator',
      description: 'Clean, responsive standard 4-function calculator with active memory registers.',
      alternates: { canonical: '/standard-calculator' },
      openGraph: { url: '/standard-calculator' },
    };
  }

  if (STANDALONE_PAGES[category]) {
    const p = STANDALONE_PAGES[category];
    if (p.key === 'about') {
      return {
        title: 'About CALC • Free Modern Online Calculator Suite (45+ Tools)',
        description: 'CALC is a privacy-first modern online calculator studio offering 45+ free online calculator suite tools across finance, health, math, daily utilities, and scientific calculations.',
        keywords: ['free online calculator suite', 'privacy-first calculator', 'modern online calculator', 'client-side calculator'],
        alternates: { canonical: `/${p.slug}` },
      };
    }
    if (p.key === 'privacy') {
      return {
        title: 'Privacy Policy • CALC Modern Calculator',
        description: 'Privacy Policy for CALC Modern Calculator: 100% client-side browser processing, localStorage preferences disclosure, and Google AdSense & cookie compliance.',
        alternates: { canonical: '/privacy-policy' },
      };
    }
    if (p.key === 'methodology') {
      return {
        title: 'Formula & Accuracy Standards • Verified Calculator Math | CALC',
        description: 'Explore accurate online calculator formulas and verified financial calculator math on CALC, including US Navy body fat & EMI formula standards, IOM clinical targets, and IEEE 754 precision.',
        keywords: ['accurate online calculator formulas', 'verified financial calculator math', 'US Navy body fat & EMI formula standards', 'IEEE 754 calculator precision'],
        alternates: { canonical: '/methodology' },
      };
    }
    if (p.key === 'security') {
      return {
        title: 'Security Architecture • Client-Side Browser Calculator | CALC',
        description: 'Zero-server, zero telemetry online calculator architecture. CALC is a client-side browser calculator and private financial calculator with no data stored on remote servers.',
        keywords: ['client-side browser calculator', 'private financial calculator no data stored', 'zero telemetry online calculator', 'local browser sandbox calculator'],
        alternates: { canonical: '/security' },
      };
    }
    if (p.key === 'contact') {
      return {
        title: 'Contact & Tool Requests • CALC Support | CALC',
        description: 'Contact CALC support to request a custom calculator, report formula bugs, or share free online calculator feedback with our engineering studio.',
        keywords: ['request a custom calculator', 'CALC support', 'free online calculator feedback', 'report calculator bug'],
        alternates: { canonical: '/contact' },
      };
    }
    if (p.key === 'terms') {
      return {
        title: 'Terms of Service • CALC Modern Calculator',
        description: 'Review CALC terms of service and free online calculator usage terms governing client-side tools, PDF exports, disclaimers, intellectual property, and AdSense compliance.',
        keywords: ['CALC terms of service', 'free online calculator usage terms', 'CALC legal compliance', 'client-side calculator terms'],
        alternates: { canonical: '/terms' },
      };
    }
    if (p.key === 'disclaimer') {
      return {
        title: 'Financial & Medical Disclaimer • CALC Modern Calculator',
        description: 'Important financial calculator disclaimer, loan EMI estimate disclaimer, and BMI and body fat medical disclaimer. CALC provides automated educational mathematical estimates only.',
        keywords: ['financial calculator disclaimer', 'BMI and body fat medical disclaimer', 'loan EMI estimate disclaimer', 'YMYL calculator disclaimer'],
        alternates: { canonical: '/disclaimer' },
      };
    }
    if (p.key === 'cookie') {
      return {
        title: 'Cookie Policy • CALC Modern Calculator',
        description: 'CALC cookie policy explaining localStorage calculation history and favorites on your device versus Google AdSense advertising cookies and how to opt out.',
        keywords: ['CALC cookie policy', 'localStorage calculation history', 'Google AdSense advertising cookies', 'DoubleClick DART opt out'],
        alternates: { canonical: '/cookie-policy' },
      };
    }
    const descMap = {
      methodology: 'Detailed breakdown of audited formulas used across CALC•: reducing-balance amortization, US Navy body composition, IOM guidelines, MoSPI CPI, and IEEE 754 precision.',
      contact: 'Contact CALC Studio for support, bug reports, or custom calculator feature requests.',
      terms: 'Terms of Service governing usage, intellectual property, and limitations of liability on CALC• Modern Calculator.',
      disclaimer: 'Financial, tax, loan, and medical/health disclaimer for CALC• calculators.',
      cookie: 'Cookie Policy explaining client-side localStorage preferences versus third-party analytics and advertising cookies.',
    };
    return {
      title: `${p.title} | CALC• Modern Calculator`,
      description: descMap[p.key] || `${p.title} for CALC• Modern Calculator.`,
      alternates: { canonical: `/${p.slug}` },
    };
  }

  const calc = getCalc(category);
  if (calc) {
    const calcCanonical = calc.cat === 'standard'
      ? (calc.id === 'box-sci-mode' ? '/scientific' : '/standard-calculator')
      : `/${calc.cat}/${calc.slug}`;
    return {
      title: `${calc.title} | CALC• Modern Calculator`,
      description: `Use the free, interactive ${calc.title} on CALC• Modern Calculator.`,
      alternates: { canonical: calcCanonical },
      openGraph: { url: calcCanonical },
    };
  }

  const normalized = normalizeSuiteKey(category);
  const titles = {
    financial: 'Financial Calculators Suite | CALC• Modern Calculator',
    fitness: 'Health & Fitness Calculators Suite | CALC• Modern Calculator',
    math: 'Math & Algebra Solvers | CALC• Modern Calculator',
    other: 'Daily Utilities & Tools | CALC• Modern Calculator',
    standard: 'Standard & Scientific Calculator | CALC• Modern Calculator',
  };
  const suiteDescs = {
    financial: 'Free client-side financial calculators for Loan EMI, In-Hand Salary, HELOC, Inflation, SIP, ROI, and Price Discounts.',
    fitness: 'Free health and body composition calculators including US Navy Body Fat, Protein Intake, BSA, Ovulation, and Pregnancy Weight Gain.',
    math: '22 interactive math and geometry solvers for percentages, statistics, logs, roots, GCD/LCM, volume, area, and triangles.',
    other: 'Everyday utility calculators for GPA, Final Grade, Bra Size, Fuel Cost, Mileage, Staircases, Gravel, and Density.',
    standard: 'Precision scientific and standard keypads with history tape, memory registers, and keyboard support.',
  };

  return {
    title: titles[normalized] || 'CALC• Modern Calculator',
    description: suiteDescs[normalized] || 'Free 100% client-side calculators on CALC• Modern Calculator.',
    alternates: { canonical: `/${category}` },
    openGraph: { url: `/${category}` },
  };
}

export default function CategoryPage({ params }) {
  const { category } = params;
  const html = getAppHtml(category);
  
  const isBf = (category || '').toLowerCase() === 'body-fat-calculator' || (category || '').toLowerCase() === 'body-fat';
  const isAbout = (category || '').toLowerCase() === 'about' || (category || '').toLowerCase() === 'about-us';
  const isMethodology = (category || '').toLowerCase() === 'methodology' || (category || '').toLowerCase() === 'formula-standards';

  const methodologySchema = isMethodology ? {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "headline": "Formula & Accuracy Standards — Verified Financial, Clinical & IEEE 754 Calculator Math",
    "name": "Formula & Accuracy Standards • Verified Calculator Math | CALC",
    "description": "Technical verification standards for accurate online calculator formulas, reducing-balance EMI amortization, US Navy body fat & EMI formula standards, IOM maternal targets, and IEEE 754 floating-point precision.",
    "keywords": "accurate online calculator formulas, verified financial calculator math, US Navy body fat & EMI formula standards, IEEE 754 precision",
    "dateModified": "2026-12-01",
    "url": "https://numzyra.com/methodology",
    "author": {
      "@type": "Organization",
      "name": "CALC Studio",
      "url": "https://numzyra.com/"
    },
    "publisher": {
      "@type": "Organization",
      "name": "CALC Studio",
      "url": "https://numzyra.com/"
    }
  } : null;

  const aboutPageSchema = isAbout ? {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "About CALC • Free Modern Online Calculator Suite (45+ Tools)",
    "url": "https://numzyra.com/about",
    "description": "CALC is a privacy-first modern online calculator studio offering 45+ free online calculator suite tools across finance, health, math, daily utilities, and scientific computation.",
    "mainEntity": {
      "@type": "Organization",
      "name": "CALC Studio",
      "url": "https://numzyra.com/"
    }
  } : null;

  const bfSoftwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Body Fat Calculator – US Navy & BMI Fat % Estimator",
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
        "item": "https://numzyra.com/body-fat-calculator"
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

