import { getAppHtml } from '@/lib/template';
import OmniCalcClient from '@/components/OmniCalcClient';

export const metadata = {
  title: 'CALC• Modern Calculator - Professional All-In-One Calculation Suite',
  description: '100% Client-Side Calculation Suite for Finance, Health, Math, and Daily Utilities. 45 verified interactive calculators.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    url: '/',
  },
};

const homeWebAppSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'CALC• Modern Calculator',
  url: 'https://numzyra.com/',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Any',
  description: '45 free, audited, 100% client-side calculators for finance, health, mathematics, and daily decisions with PDF export and local history.',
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
        text: 'Yes. Every calculator on CALC• executes 100% locally inside your browser JavaScript runtime. Your salaries, loan balances, tax figures, and body measurements never leave your device or touch a server.',
      },
    },
    {
      '@type': 'Question',
      name: 'How accurate are the formulas used across CALC• calculators?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'All engines follow established mathematical and clinical formulas—such as reducing-balance loan amortization, Fisher inflation equations against MoSPI CPI benchmarks, U.S. Navy body composition equations, IOM pregnancy guidelines, and IEEE 754 double-precision floating-point arithmetic.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is CALC• completely free without creating an account?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. All 45 calculators, interactive charts, amortization schedules, favorites, and PDF exports are 100% free with zero registration, sign-up walls, or paywalls.',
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
      name: 'Does CALC• work cleanly on mobile devices and slow connections?',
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

