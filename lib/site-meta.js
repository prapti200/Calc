import { CALC_SEO_CATALOG } from './seo-catalog';

export const SITE = 'https://numzyra.com';
export const home = {
  title: '45 Free Online Calculators for Math, Money & Health | Numzyra',
  description: 'Calculate percentages, GPA, slope, loan EMI, take-home pay and more. Search 45 free calculators, explore worked examples and save favorites without signing up.',
  path: '/',
};

export const categories = {
  financial: {
    name: 'Financial Calculators',
    title: 'Financial Calculators – EMI, SIP, Salary & ROI | Numzyra',
    description: 'Compare bike loan payments, HELOC costs and investment returns. Estimate take-home pay, purchasing power or the price of a discounted item.',
    path: '/financial',
  },
  fitness: {
    name: 'Health & Fitness Calculators',
    title: 'Health Calculators – Body Fat, Protein & Cycles | Numzyra',
    description: 'Estimate body fat, daily protein and body surface area, or check cycle dates, fertile days and pregnancy weight gain by week.',
    path: '/fitness',
  },
  math: {
    name: 'Math Calculators',
    title: 'Math Calculators – Percentages, Algebra & Geometry | Numzyra',
    description: 'Calculate a percentage change, graph the slope of a line, build a factor tree or solve a triangle. Browse 22 math calculators with formulas and examples.',
    path: '/math',
  },
  other: {
    name: 'Everyday Calculators',
    title: 'Everyday Calculators – GPA, Fuel, Stairs & Gravel | Numzyra',
    description: 'Plan a trip, estimate materials, calculate a course grade or compare clothing sizes. Find a calculator for school, travel and home projects.',
    path: '/other',
  },
};

export const policies = {
  about: ['About Numzyra', 'Meet the team behind Numzyra and learn how our free calculators for math, money, health and everyday tasks work.', 'about'],
  methodology: ['How Our Calculator Formulas Work', 'Explore the formulas, units, rounding rules and examples behind Numzyra’s financial, math and health calculators.', 'methodology'],
  security: ['How Numzyra Handles Calculator Data', 'Learn how calculations run in your browser, what is stored on your device and how to manage your calculator history.', 'security'],
  privacy: ['Privacy Policy', 'Read how Numzyra handles calculator inputs, local history, cookies, analytics and ads, and how to manage your privacy settings.', 'privacy-policy'],
  terms: ['Terms of Service', 'Review the terms for using Numzyra calculators, results, downloadable reports and educational content.', 'terms'],
  disclaimer: ['Financial & Health Disclaimer', 'Understand the limitations of financial estimates and health calculations and when to seek professional advice.', 'disclaimer'],
  cookie: ['Cookie Policy', 'Find out how Numzyra uses cookies, local storage and third-party analytics, and how to manage your preferences.', 'cookie-policy'],
  contact: ['Contact Numzyra & Request a Calculator', 'Suggest a new calculator, report a calculation error or send feedback about an existing tool to the Numzyra team.', 'contact'],
  editorial: ['Editorial Policy', 'Learn how Numzyra selects sources, reviews formulas and handles corrections to calculator guides and examples.', 'editorial-policy'],
  affiliate: ['Affiliate & Advertising Disclosure', 'Read how advertising and affiliate links support Numzyra’s free calculators and how we handle editorial independence.', 'affiliate-disclosure'],
};

export const pages = {
  home,
  ...categories,
  ...Object.fromEntries(Object.entries(policies).map(([key, [name, description, slug]]) =>
    [key, { title: name.includes('Numzyra') ? name : name + ' | Numzyra', description, path: '/' + slug }])),
  ...Object.values(CALC_SEO_CATALOG).reduce((map, entry) => {
    map[entry.id] = { title: entry.metaTitle, description: entry.metaDescription, path: entry.canonicalPath, name: entry.name, instruction: entry.instruction };
    return map;
  }, {}),
};

export function pageMetadata({ title, description, path }) {
  const url = SITE + path;
  const images = ['/assets/numzyra-logo-full.jpg'];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { siteName: 'Numzyra', type: 'website', title, description, url, images },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}
