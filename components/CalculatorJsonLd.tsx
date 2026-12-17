import React from 'react';

export interface JsonLdObject {
  '@context': string;
  '@type': string;
  [key: string]: unknown;
}

interface CalculatorJsonLdProps {
  softwareSchema?: JsonLdObject | null;
  breadcrumbSchema?: JsonLdObject | null;
  faqSchema?: JsonLdObject | null;
}

export default function CalculatorJsonLd({
  softwareSchema,
  breadcrumbSchema,
  faqSchema,
}: CalculatorJsonLdProps) {
  return (
    <>
      {softwareSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
        />
      )}
      {breadcrumbSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
      )}
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
    </>
  );
}
