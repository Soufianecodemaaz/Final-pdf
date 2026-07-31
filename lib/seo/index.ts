export interface SEOProps {
  title: string;
  description: string;
  slug: string;
  locale: string;
  baseUrl?: string;
}

export const SUPPORTED_LOCALES = ['lv', 'lt', 'et', 'en'] as const;
export type SupportedLocale = typeof SUPPORTED_LOCALES[number];

export function getAppBaseUrl(): string {
  if (typeof window !== 'undefined') {
    return window.location.origin;
  }
  return process.env.APP_URL || 'https://balticpdf.com';
}

export function generateHreflangs(slug: string = '') {
  const baseUrl = getAppBaseUrl();
  const cleanSlug = slug ? (slug.startsWith('/') ? slug : `/${slug}`) : '';

  const hreflangs: Record<string, string> = {
    'lv': `${baseUrl}/lv${cleanSlug}`,
    'lt': `${baseUrl}/lt${cleanSlug}`,
    'et': `${baseUrl}/et${cleanSlug}`,
    'en': `${baseUrl}/en${cleanSlug}`,
    'x-default': `${baseUrl}/en${cleanSlug}`,
  };

  return hreflangs;
}

export function generateSoftwareAppSchema({
  title,
  description,
  slug,
  locale,
}: {
  title: string;
  description: string;
  slug: string;
  locale: string;
}) {
  const baseUrl = getAppBaseUrl();
  const pageUrl = `${baseUrl}/${locale}/${slug}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    'name': title,
    'description': description,
    'operatingSystem': 'All (Web-based)',
    'applicationCategory': 'BusinessApplication',
    'offers': {
      '@type': 'Offer',
      'price': '0',
      'priceCurrency': 'EUR',
      'availability': 'https://schema.org/InStock',
    },
    'aggregateRating': {
      '@type': 'AggregateRating',
      'ratingValue': '4.9',
      'ratingCount': '1240',
      'bestRating': '5',
      'worstRating': '1',
    },
    'url': pageUrl,
    'browserRequirements': 'Requires JavaScript. Requires HTML5.',
    'softwareVersion': '1.0.0',
    'author': {
      '@type': 'Organization',
      'name': 'BalticPDF',
      'url': baseUrl,
    },
  };
}

export function generateFAQSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': faqs.map((faq) => ({
      '@type': 'Question',
      'name': faq.question,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': faq.answer,
      },
    })),
  };
}

export function generateBreadcrumbSchema({
  locale,
  slug,
  toolName,
}: {
  locale: string;
  slug: string;
  toolName: string;
}) {
  const baseUrl = getAppBaseUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': [
      {
        '@type': 'ListItem',
        'position': 1,
        'name': 'Home',
        'item': `${baseUrl}/${locale}`,
      },
      {
        '@type': 'ListItem',
        'position': 2,
        'name': toolName,
        'item': `${baseUrl}/${locale}/${slug}`,
      },
    ],
  };
}
