import { getAppHtml } from '@/lib/template';
import OmniCalcClient from '@/components/OmniCalcClient';

export const metadata = {
  title: {
    absolute: 'Numzyra — Free Online Financial, Health & Math Calculators',
  },
  description: 'Explore 49 free calculators for math, money, health and everyday tasks. Find factors, graph a slope or estimate loan payments without signing up.',
  alternates: {
    canonical: 'https://numzyra.com/',
  },
  openGraph: {
    siteName: 'Numzyra',
    title: 'Numzyra — Free Online Financial, Health & Math Calculators',
    description: 'Explore 49 free calculators for math, money, health and everyday tasks. Find factors, graph a slope or estimate loan payments without signing up.',
    url: 'https://numzyra.com/',
    type: 'website',
    images: ['/assets/numzyra-logo-full.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Numzyra — Free Online Financial, Health & Math Calculators',
    description: 'Explore 49 free calculators for math, money, health and everyday tasks. Find factors, graph a slope or estimate loan payments without signing up.',
    images: ['/assets/numzyra-logo-full.jpg'],
  },
};

const homeOrganizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Numzyra',
  url: 'https://numzyra.com/',
  logo: {
    '@type': 'ImageObject',
    url: 'https://numzyra.com/assets/numzyra-logo-512.png',
    width: 512,
    height: 512,
  },
  image: 'https://numzyra.com/assets/numzyra-logo-512.png',
};

const homeWebSiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Numzyra',
  alternateName: 'numzyra.com',
  url: 'https://numzyra.com/',
  publisher: {
    '@type': 'Organization',
    name: 'Numzyra',
    logo: {
      '@type': 'ImageObject',
      url: 'https://numzyra.com/assets/numzyra-logo-512.png',
      width: 512,
      height: 512,
    },
  },
};

const homeWebAppSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Numzyra',
  url: 'https://numzyra.com/',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Any',
  description: '49 free, 100% client-side calculators for finance, health, mathematics, and daily decisions with PDF export and local history.',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
};

const homeFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Are my financial, health, and personal calculations really 100% private?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Every calculator on Numzyra executes 100% locally inside your browser JavaScript runtime. Your salaries, loan balances, tax figures, and body measurements never leave your device or touch a server.',
      },
    },
    {
      '@type': 'Question',
      name: 'How accurate are the formulas used across Numzyra calculators?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'All engines follow established mathematical and clinical formulas—such as reducing-balance loan amortization, Fisher inflation equations against MoSPI CPI benchmarks, U.S. Navy body composition equations, IOM pregnancy guidelines, and IEEE 754 double-precision floating-point arithmetic.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is Numzyra completely free without creating an account?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. All 49 calculators, interactive charts, amortization schedules, favorites, and PDF exports are 100% free with zero registration, sign-up walls, or paywalls.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do Calculation History, Favorites, and PDF exports work without an account?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Your saved favorites, calculation history tape, theme mode, and preferred currency are stored strictly in your browser localStorage, while PDF summaries are rendered directly on your device.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does Numzyra work cleanly on mobile devices and slow connections?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Every calculator workspace, chart, and keypad adapts cleanly to mobile, tablet, and desktop screens and continues calculating instantaneously in your browser once loaded.',
      },
    },
  ],
};

export default function HomePage() {
  const html = getAppHtml('/');
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeOrganizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeWebSiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeWebAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqSchema) }}
      />
      <div id="omnicalc-app-root" dangerouslySetInnerHTML={{ __html: html }} suppressHydrationWarning />
      <OmniCalcClient />
    </>
  );
}

