import { getAppHtml } from '@/lib/template';
import OmniCalcClient from '@/components/OmniCalcClient';

import { home, pageMetadata } from '@/lib/site-meta';

export const metadata = pageMetadata(home);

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

const homeWebAppSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Numzyra',
  url: 'https://numzyra.com/',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'All',
  description: home.description,
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeWebAppSchema) }}
      />
      <div id="omnicalc-app-root" dangerouslySetInnerHTML={{ __html: html }} suppressHydrationWarning />
      <OmniCalcClient />
    </>
  );
}

