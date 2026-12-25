import { getAppHtml } from '@/lib/template';
import { getAllStaticCalcParams, getCalc } from '@/lib/registry';
import OmniCalcClient from '@/components/OmniCalcClient';
import { buildCalculatorPageSchemas, getCalculatorSeo } from '@/lib/calculator-seo';
import {
  SLOPE_SEO_META,
  SLOPE_SOFTWARE_SCHEMA,
  SLOPE_FAQ_SCHEMA,
  SLOPE_BREADCRUMB_SCHEMA,
} from '@/lib/slope-guide';

export async function generateStaticParams() {
  return getAllStaticCalcParams();
}

export async function generateMetadata({ params }) {
  const { category, slug } = await params;
  const calc = getCalc(category, slug);

  if (slug === 'inflation-calculator' || slug === 'inflation' || calc?.id === 'sec-inflation-calc') {
    return {
      title: 'Inflation Calculator India – Future Value & Purchasing Power',
      description: 'Free Inflation Calculator India to check future value of money, purchasing power loss, and real returns using RBI & MoSPI CPI rates. Fast, accurate & mobile-ready.',
      keywords: [
        'inflation calculator',
        'inflation calculator india',
        'future value of money calculator',
        'purchasing power calculator',
        'CPI inflation calculator India',
        'rupee value over time',
        'inflation adjusted return calculator',
        'historical inflation rate in India',
        'CAGR inflation formula',
        'consumer price index',
        'rbi inflation target',
        'cpi inflation',
        'mospi cpi'
      ],
      alternates: {
        canonical: 'https://numzyra.com/financial/inflation-calculator',
      },
      openGraph: {
        siteName: 'Numzyra',
        title: 'Inflation Calculator India – Future Value & Purchasing Power',
        description: 'Free Inflation Calculator India to check future value of money, purchasing power loss, and real returns using RBI & MoSPI CPI rates. Fast, accurate & mobile-ready.',
        url: 'https://numzyra.com/financial/inflation-calculator',
        type: 'website',
      },
      twitter: {
        card: 'summary_large_image',
        title: 'Inflation Calculator India – Future Value & Purchasing Power',
        description: 'Free Inflation Calculator India to check future value of money, purchasing power loss, and real returns using RBI & MoSPI CPI rates. Fast, accurate & mobile-ready.',
      keywords: [
        'inflation calculator',
        'inflation calculator india',
        'future value of money calculator',
        'purchasing power calculator',
        'CPI inflation calculator India',
        'rupee value over time',
        'inflation adjusted return calculator',
        'historical inflation rate in India',
        'CAGR inflation formula',
        'consumer price index',
        'rbi inflation target',
        'cpi inflation',
        'mospi cpi'
      ],
      },
    };
  }

        if (slug === 'body-fat-calculator' || slug === 'body-fat' || slug === 'bf' || calc?.id === 'sec-bf-calc') {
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

if (slug === 'salary-calculator' || slug === 'salary' || calc?.id === 'sec-salary-calc') {
    return {
      title: 'Salary Calculator – In Hand, ADP & 8th Pay Commission (2026)',
      description: 'Free online Salary Calculator to check monthly take-home pay. Use our In Hand Salary Calculator, ADP Salary Calculator paycheck estimator, and 8th Pay Commission Salary Calculator.',
      keywords: [
        'salary calculator',
        'in hand salary calculator',
        'adp salary calculator',
        '8th pay commission salary calculator',
        'ctc to in hand salary',
        'take home pay calculator',
        'paycheck estimator',
        '8th cpc salary calculator',
        'fitment factor calculator',
        'gross to net salary',
        'fy 2026-27 salary calculator'
      ],
      alternates: {
        canonical: 'https://numzyra.com/financial/salary-calculator',
      },
      openGraph: {
        siteName: 'Numzyra',
        title: 'Salary Calculator – In Hand, ADP & 8th Pay Commission (2026)',
        description: 'Free online Salary Calculator to check monthly take-home pay. Use our In Hand Salary Calculator, ADP Salary Calculator paycheck estimator, and 8th Pay Commission Salary Calculator.',
        url: 'https://numzyra.com/financial/salary-calculator',
        type: 'website',
      },
      twitter: {
        card: 'summary_large_image',
        title: 'Salary Calculator – In Hand, ADP & 8th Pay Commission (2026)',
        description: 'Free online Salary Calculator to check monthly take-home pay. Use our In Hand Salary Calculator, ADP Salary Calculator paycheck estimator, and 8th Pay Commission Salary Calculator.',
        keywords: [
          'salary calculator',
          'in hand salary calculator',
          'adp salary calculator',
          '8th pay commission salary calculator'
        ],
      },
    };
  }

  if (slug === 'heloc-calculator' || slug === 'heloc' || calc?.id === 'sec-heloc-calc') {
    return {
      title: 'HELOC Calculator – Monthly Draw & Repayment Payment Estimator',
      description: 'Free HELOC Calculator to estimate your monthly payment during both the interest-only draw period and principal-and-interest repayment phase, plus max credit line.',
      keywords: [
        'heloc calculator',
        'heloc calculator payment',
        'home equity line of credit calculator',
        'heloc payment calculator',
        'heloc interest only payment calculator',
        'heloc draw period and repayment period calculator',
        'combined loan to value (CLTV) calculator',
        'how much equity can I borrow',
        'heloc amortization schedule',
        'heloc rates november 2026',
        'payment shock'
      ],
      alternates: {
        canonical: 'https://numzyra.com/financial/heloc-calculator',
      },
      openGraph: {
        siteName: 'Numzyra',
        title: 'HELOC Calculator – Monthly Draw & Repayment Payment Estimator',
        description: 'Free HELOC Calculator to estimate your monthly payment during both the interest-only draw period and principal-and-interest repayment phase, plus max credit line.',
        url: 'https://numzyra.com/financial/heloc-calculator',
        type: 'website',
      },
      twitter: {
        card: 'summary_large_image',
        title: 'HELOC Calculator – Monthly Draw & Repayment Payment Estimator',
        description: 'Free HELOC Calculator to estimate your monthly payment during both the interest-only draw period and principal-and-interest repayment phase, plus max credit line.',
        keywords: [
          'heloc calculator',
          'heloc calculator payment',
          'home equity line of credit calculator',
          'heloc payment calculator',
          'heloc interest only payment calculator',
          'heloc draw period and repayment period calculator',
          'combined loan to value (CLTV) calculator',
          'how much equity can I borrow',
          'heloc amortization schedule'
        ],
      },
    };
  }

    if (calc?.id === 'sec-loan-calc' || slug === 'bike-emi-calculator') {
    const bikeTitle = 'Bike EMI Calculator – Two-Wheeler Loan EMI & Interest Calculator | Numzyra';
    const bikeDesc = 'Calculate your monthly two-wheeler loan EMI instantly with Numzyra’s free Bike EMI Calculator. Check down payment impact, reducing-balance interest, tenure comparison, and amortization schedule.';
    return {
      title: {
        absolute: bikeTitle,
      },
      description: bikeDesc,
      keywords: [
        'bike emi calculator',
        'two wheeler loan emi calculator',
        'bike loan emi calculator',
        'scooter loan emi calculator',
      ],
      alternates: {
        canonical: 'https://numzyra.com/financial/bike-emi-calculator',
      },
      openGraph: {
        siteName: 'Numzyra',
        type: 'website',
        title: bikeTitle,
        description: bikeDesc,
        url: 'https://numzyra.com/financial/bike-emi-calculator',
      },
      twitter: {
        card: 'summary_large_image',
        title: bikeTitle,
        description: bikeDesc,
      },
    };
  }

  if (calc?.id === 'sec-factor-calc' || slug === 'factor-calculator' || slug === 'factor' || slug === 'factors' || slug === 'prime-factors' || slug === 'divisors') {
    const factorTitle = 'Factor Calculator – Find All Factors, Factor Pairs & Factor Tree | Numzyra';
    const factorDesc = 'Free online Factor Calculator to instantly find all positive and negative factors, factor pairs, prime factorization, visual factor tree, and divisor formulas for any integer.';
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

  if (calc?.id === 'sec-slope-calc' || slug === 'slope-calculator' || slug === 'slope' || slug === 'gradient' || slug === 'slope-intercept-calculator') {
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
    const calcCanonical = calcSeo?.canonicalPath || `/${calc.cat}/${calc.slug}`;
    const calcTitle = calcSeo?.title || calc.title;
    const calcDesc = calcSeo?.description || `Use the free, interactive ${calc.title} on Numzyra - 100% client-side precision calculations, instantaneous results, and comprehensive benchmarks.`;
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

  return {
    title: 'Calculator',
  };
}

export default async function CalculatorPage({ params }) {
  const { category, slug } = await params;
  const calc = getCalc(category, slug);
  const html = getAppHtml(`${category}/${slug}`);

  const isBikeCalc = calc?.id === 'sec-loan-calc' || slug === 'bike-emi-calculator';
  const isInflationCalc = slug === 'inflation-calculator' || slug === 'inflation' || calc?.id === 'sec-inflation-calc';
  const isBfCalc = slug === 'body-fat-calculator' || slug === 'body-fat' || slug === 'bf' || calc?.id === 'sec-bf-calc';
  const isSlopeCalc = calc?.id === 'sec-slope-calc' || slug === 'slope-calculator' || slug === 'slope' || slug === 'gradient' || slug === 'slope-intercept-calculator';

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

const isSalaryCalc = slug === 'salary-calculator' || slug === 'salary' || calc?.id === 'sec-salary-calc';

  const salarySoftwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Salary Calculator – In Hand, ADP & 8th Pay Commission",
    "url": "https://numzyra.com/financial/salary-calculator",
    "operatingSystem": "Any",
    "applicationCategory": "FinanceApplication",
    "description": "Free online Salary Calculator to check monthly take-home pay. Use our In Hand Salary Calculator, ADP Salary Calculator paycheck estimator, and 8th Pay Commission Salary Calculator.",
    "keywords": "salary calculator, in hand salary calculator, adp salary calculator, 8th pay commission salary calculator",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "INR"
    }
  };

  const salaryFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How accurate is this salary calculator?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "This salary calculator provides institutional-grade mathematical accuracy by applying official statutory payroll formulas. The In Hand Salary mode incorporates the latest FY 2026-27 Union Budget tax slabs (including the enhanced ₹75,000 standard deduction and Section 87A full rebate for taxable income up to ₹12 Lakhs), the Employees' Provident Fund Act (12% and ₹1,800 cap), and state Professional Tax schedules. The ADP mode calculates standard US federal and state withholding models, and the 8th Pay Commission mode uses established Central Pay Commission merger mechanics."
        }
      },
      {
        "@type": "Question",
        "name": "How do I calculate monthly take-home in the in hand salary calculator?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "In the in hand salary calculator tab, simply input your annual Cost to Company (CTC) package and configure your Basic Pay percentage (typically 50%). The calculator automatically subtracts employer-side retirement accruals (Employer EPF and statutory gratuity) to arrive at Gross Salary, then deducts Employee EPF (12%), monthly Professional Tax (₹200), and income tax TDS to yield your exact net take-home salary deposited each month."
        }
      },
      {
        "@type": "Question",
        "name": "How does the ADP salary calculator mode differ from CTC calculation?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The adp salary calculator mode is designed for gross-to-net paycheck calculations rather than annual CTC packages. Instead of deducting employer costs from an overall package, it starts directly with your gross wage per pay period (Bi-Weekly, Semi-Monthly, Weekly, or Monthly) and itemizes pre-tax retirement deductions (401k/NPS), statutory social insurance (FICA 6.2% Social Security + 1.45% Medicare), and income tax withholding to show your exact check-by-check take-home pay."
        }
      },
      {
        "@type": "Question",
        "name": "What fitment factor does the 8th pay commission salary calculator use?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Our 8th pay commission salary calculator provides multiple fitment factor scenarios based on proposals submitted by staff associations and central employee confederations: 2.10 (conservative baseline), 2.28 (parity hike), 2.57 (matching the 7th CPC fitment factor benchmark), and 2.86 (ambitious proposal). You can also adjust the custom fitment slider anywhere between 1.80 and 3.50 to test custom revision models while accounting for X, Y, and Z city HRA revisions."
        }
      }
    ]
  };

  const salaryBreadcrumbSchema = {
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
        "name": "Financial Calculators",
        "item": "https://numzyra.com/financial"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Salary Calculator",
        "item": "https://numzyra.com/financial/salary-calculator"
      }
    ]
  };

  const isHelocCalc = slug === 'heloc-calculator' || slug === 'heloc' || calc?.id === 'sec-heloc-calc';

  const inflationSoftwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Inflation Calculator India",
    "url": "https://numzyra.com/financial/inflation-calculator",
    "operatingSystem": "Any",
    "applicationCategory": "FinanceApplication",
    "description": "Free Inflation Calculator India to check future value of money, purchasing power loss, and real returns using RBI & MoSPI CPI rates. Fast, accurate & mobile-ready.",
    "keywords": "inflation calculator, inflation calculator india, future value of money calculator, purchasing power calculator, CPI inflation calculator India, rupee value over time, inflation adjusted return calculator, historical inflation rate in India, CAGR inflation formula, consumer price index, rbi inflation target, cpi inflation, mospi cpi",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "INR"
    }
  };

  const inflationFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is an inflation calculator and how does it work?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "An inflation calculator is an online financial modeling tool that computes how rising price levels decrease the purchasing power of money over time. By applying the compound inflation formula FV = PV × (1 + r)^n, it projects the future cost of today's goods and reveals the real, inflation-eroded value of your savings across any selected time horizon."
        }
      },
      {
        "@type": "Question",
        "name": "How is inflation calculated in India?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "India measures retail inflation through the Consumer Price Index (CPI), compiled and released monthly by the Ministry of Statistics and Programme Implementation (MoSPI) using the revised 2024=100 base series. CPI monitors price changes across a representative consumption basket encompassing food and beverages, fuel and light, clothing, housing, and miscellaneous services. Wholesale inflation is separately tracked through the Wholesale Price Index (WPI) published by the Office of the Economic Adviser."
        }
      },
      {
        "@type": "Question",
        "name": "What is the average inflation rate in India to use for retirement planning?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "For comprehensive retirement planning in India, certified financial planners advise assuming a conservative long-term baseline inflation rate of 6.0% per annum for standard household and lifestyle expenses. However, for specialized expenditure baskets such as healthcare, hospital treatments, and children's higher education, dedicated category rates of 8% to 10% per annum should be modeled to avoid severe retirement corpus deficits."
        }
      },
      {
        "@type": "Question",
        "name": "What is the RBI's inflation target in India?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The Reserve Bank of India (RBI), under the flexible inflation targeting framework established with the Ministry of Finance, has set a medium-term headline retail CPI target of 4.0% with a tolerance band of ±2% (ranging between 2.0% and 6.0%) for the five-year monetary policy horizon extending through 2026–2031."
        }
      },
      {
        "@type": "Question",
        "name": "How much will ₹1 lakh be worth after 10 or 20 years?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "At a standard 6.0% annual inflation rate, ₹1,00,000 (1 Lakh) today will have a real purchasing power of approximately ₹55,839 after 10 years (representing a 44.2% loss in real value). After 20 years, its purchasing power will erode to just ₹31,180 (a 68.8% loss in value). Conversely, purchasing a basket of goods costing ₹1,00,000 today will require ₹1,79,085 in 10 years and ₹3,20,714 in 20 years."
        }
      },
      {
        "@type": "Question",
        "name": "What is the difference between nominal return and real inflation-adjusted return?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Nominal return is the unadjusted percentage gain produced by an investment before accounting for taxes and inflation. Real inflation-adjusted return, calculated via the Fisher Equation Real Return = [(1 + Nominal) / (1 + Inflation)] - 1, measures the true expansion in your purchasing power. For example, an investment earning 6.5% nominal return when inflation is 6.0% delivers a true pre-tax real return of only +0.47%."
        }
      },
      {
        "@type": "Question",
        "name": "How can I beat inflation in India?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "To consistently beat inflation in India, capital must be allocated into productive growth asset classes that historically outpace retail CPI. Core inflation-beating instruments include diversified equity mutual funds and index funds (Nifty 50 and Sensex historically yielding 11%–13% CAGR over 10+ years), National Pension System (NPS) Tier-1 equity schemes, Sovereign Gold Bonds (SGBs) or physical gold as a monetary debasement hedge, and commercial real estate or REITs with contractual rent escalation clauses."
        }
      }
    ]
  };

  const inflationBreadcrumbSchema = {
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
        "name": "Financial Calculators",
        "item": "https://numzyra.com/financial"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Inflation Calculator India",
        "item": "https://numzyra.com/financial/inflation-calculator"
      }
    ]
  };


  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "Bike EMI Calculator",
    "url": "https://numzyra.com/financial/bike-emi-calculator",
    "operatingSystem": "Any",
    "applicationCategory": "FinanceApplication",
    "description": "Calculate your monthly two-wheeler loan EMI instantly with Numzyra’s free Bike EMI Calculator. Check down payment impact, reducing-balance interest, tenure comparison, and amortization schedule.",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "INR"
    }
  };

  const bikeBreadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://numzyra.com/" },
      { "@type": "ListItem", "position": 2, "name": "Financial Calculators", "item": "https://numzyra.com/financial" },
      { "@type": "ListItem", "position": 3, "name": "Bike EMI Calculator", "item": "https://numzyra.com/financial/bike-emi-calculator" }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How is bike loan EMI calculated in India?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Bike loan EMI in India is calculated using the reducing-balance formula: EMI = [P × R × (1 + R)^N] / [(1 + R)^N - 1], where P is the net loan principal (On-Road Price minus Down Payment), R is the monthly interest rate (Annual Rate ÷ 12 ÷ 100), and N is the loan tenure in months."
        }
      },
      {
        "@type": "Question",
        "name": "What is the typical interest rate for a two-wheeler loan in 2026?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Two-wheeler and scooter loan interest rates in India in 2026 typically range from 9.5% to 16.5% per annum (reducing balance) at leading banks and NBFCs, depending on your CIBIL score, down payment ratio, and whether you buy an electric or petrol two-wheeler."
        }
      },
      {
        "@type": "Question",
        "name": "How does a higher down payment reduce my bike EMI?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Paying a higher down payment (for example 20%–30% of the on-road bike price) directly reduces the loan principal P. Because interest accrues only on P, both your monthly EMI and cumulative interest outflow drop significantly."
        }
      },
      {
        "@type": "Question",
        "name": "Is two-wheeler loan interest calculated on a flat rate or reducing balance?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Scheduled banks use the reducing-balance method where interest is charged only on the unpaid principal each month. Some dealers quote a flat interest rate on the original loan amount—a 10% flat rate is roughly equivalent to an 18%–19% reducing-balance rate."
        }
      },
      {
        "@type": "Question",
        "name": "Can I use this calculator for electric scooters (EV) and superbikes?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Whether you are financing a commuter scooter, an electric two-wheeler (such as Ather or Ola), or a 350cc+ cruiser or superbike up to ₹25,00,000, the reducing-balance EMI engine calculates exact monthly installments and schedules."
        }
      },
      {
        "@type": "Question",
        "name": "Can I prepay or foreclose my bike loan early?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Most banks and NBFCs allow partial prepayment or full foreclosure of two-wheeler loans after 6 to 12 EMIs, often with a nominal foreclosure charge of 2%–5% on the remaining principal. Prepaying early in the tenure maximizes interest savings."
        }
      }
    ]
  };


  const helocSoftwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "HELOC Calculator",
    "url": "https://numzyra.com/financial/heloc-calculator",
    "operatingSystem": "Any",
    "applicationCategory": "FinanceApplication",
    "description": "Free HELOC Calculator to estimate your monthly payment during both the interest-only draw period and principal-and-interest repayment phase, plus max credit line.",
    "keywords": "heloc calculator, heloc calculator payment, home equity line of credit calculator, heloc payment calculator, heloc interest only payment calculator, heloc draw period and repayment period calculator, combined loan to value (CLTV) calculator, how much equity can I borrow, heloc amortization schedule",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    }
  };

  const helocFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How is a HELOC monthly payment calculated?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "A HELOC monthly payment is calculated in two phases: during the draw period, payments are interest-only: Payment = Balance × (APR / 12). During the repayment period, the balance fully amortizes over the remaining term (typically 20 years) combining principal and interest using the standard amortization formula."
        }
      },
      {
        "@type": "Question",
        "name": "What is the monthly payment on a $50,000 HELOC?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "At a benchmark rate of 7.50% APR, the monthly payment on a $50,000 HELOC during a 10-year interest-only draw period is $312.50 per month. During a subsequent 20-year repayment period, the monthly payment resets to $402.80 per month (a +$90.30/mo jump)."
        }
      },
      {
        "@type": "Question",
        "name": "What is the monthly payment on a $100,000 HELOC?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "At 7.50% APR, the monthly payment on a $100,000 HELOC is $625.00 per month during the interest-only draw period, and $805.59 per month during a 20-year repayment period."
        }
      },
      {
        "@type": "Question",
        "name": "How much home equity do I need to qualify for a HELOC?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Most lenders require homeowners to retain at least 15% to 20% equity in their home, capping the Combined Loan-to-Value (CLTV) ratio at 80% to 85% across all mortgage balances."
        }
      },
      {
        "@type": "Question",
        "name": "What happens when my HELOC draw period ends?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "When the draw period ends (typically after 10 years), withdrawal privileges freeze and the loan automatically converts into a fully amortizing repayment phase, causing payments to jump to cover both principal reduction and interest."
        }
      },
      {
        "@type": "Question",
        "name": "Are HELOC interest payments tax-deductible?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Under current IRS tax rules through 2026, HELOC interest is tax-deductible only if the borrowed funds are used to buy, build, or substantially improve the home securing the loan."
        }
      },
      {
        "@type": "Question",
        "name": "Can I pay off my HELOC early without a penalty?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Most lenders permit early payoff without a prepayment penalty, though some charge an early closure fee ($300 to $500) if the line of credit is formally closed within the first 24 to 36 months."
        }
      }
    ]
  };

  const helocBreadcrumbSchema = {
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
        "name": "Financial Calculators",
        "item": "https://numzyra.com/financial"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "HELOC Calculator",
        "item": "https://numzyra.com/financial/heloc-calculator"
      }
    ]
  };

  const hasCustomSchema = isInflationCalc || isBfCalc || isSalaryCalc || isHelocCalc || isBikeCalc || isSlopeCalc;
  const genericCalcBundle = !hasCustomSchema && calc ? buildCalculatorPageSchemas(calc) : null;
  const genericCalcTitle = calc?.title || slug.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  const genericAppCat =
    (calc?.cat === 'financial' || category === 'finance' || category === 'financial') ? 'FinanceApplication'
    : (calc?.cat === 'fitness' || category === 'health' || category === 'fitness') ? 'HealthApplication'
    : (calc?.cat === 'math' || category === 'math') ? 'EducationalApplication'
    : 'UtilitiesApplication';
  const fallbackCat = calc?.cat === 'utility' ? 'other' : (calc?.cat || category);
  const canonicalUrl = `https://numzyra.com/${calc?.cat || category}/${calc?.slug || slug}`;
  const genericSoftwareSchema = !hasCustomSchema ? (genericCalcBundle?.softwareSchema || {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": genericCalcTitle,
    "url": canonicalUrl,
    "operatingSystem": "Any",
    "applicationCategory": genericAppCat,
    "description": `Free 100% client-side ${genericCalcTitle} with mathematical formula reference, worked example, and local PDF export.`,
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    }
  }) : null;
  const genericFaqSchema = !hasCustomSchema ? (genericCalcBundle?.faqSchema || null) : null;
  const genericBreadcrumbSchema = !hasCustomSchema ? (genericCalcBundle?.breadcrumbSchema || {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://numzyra.com/" },
      { "@type": "ListItem", "position": 2, "name": fallbackCat.charAt(0).toUpperCase() + fallbackCat.slice(1), "item": `https://numzyra.com/${fallbackCat}` },
      { "@type": "ListItem", "position": 3, "name": genericCalcTitle, "item": canonicalUrl }
    ]
  }) : null;

  return (
    <>
      {genericSoftwareSchema && (
        <>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(genericSoftwareSchema) }}
          />
          {genericFaqSchema && (
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(genericFaqSchema) }}
            />
          )}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(genericBreadcrumbSchema) }}
          />
        </>
      )}
      {isInflationCalc && (
        <>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(inflationSoftwareSchema) }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(inflationFaqSchema) }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(inflationBreadcrumbSchema) }}
          />
        </>
      )}
      {isBfCalc && (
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
      {isSalaryCalc && (
        <>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(salarySoftwareSchema) }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(salaryFaqSchema) }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(salaryBreadcrumbSchema) }}
          />
        </>
      )}
      {isHelocCalc && (
        <>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(helocSoftwareSchema) }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(helocFaqSchema) }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(helocBreadcrumbSchema) }}
          />
        </>
      )}

      {isBikeCalc && (
        <>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(bikeBreadcrumbSchema) }}
          />
        </>
      )}
      {isSlopeCalc && (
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
