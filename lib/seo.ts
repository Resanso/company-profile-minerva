import { Metadata } from 'next';
import { locales, localeNames, type Locale } from '@/lib/i18n';

export const siteConfig = {
  name: 'Future Tech',
  title: 'Future Tech — Engineering intelligence into industrial operations',
  description: 'Engineering intelligence into industrial operations. Future Tech designs, integrates and delivers systems that link equipment, people and vehicles on site to data, digital twins and analytics. MINERVA, its platform, took #1 at the Ericsson Hackathon 2025.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://minerva-energy.com',
  author: 'Future Tech',
  keywords: [
    'Industrial Intelligence',
    'Digital Twin',
    'Industrial AI',
    'MINERVA',
    'Deep Tech',
    'Smart Factory',
    'Predictive Maintenance',
    'Industry 4.0',
    'IoT Industrial',
    'Energy Intelligence',
    'Manufacturing AI',
  ],
  social: {
    twitter: '@minervaenergy',
    linkedin: 'company/minerva-energy',
  },
};

export function generateMetadata({
  title,
  description,
  image = '/og-image.jpg',
  noIndex = false,
  lang = 'en',
  path = '',
}: {
  title?: string;
  description?: string;
  image?: string;
  noIndex?: boolean;
  lang?: Locale;
  /** Path after the locale segment, e.g. "/projects". Drives canonical and hreflang. */
  path?: string;
}): Metadata {
  const pageTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.title;
  const pageDescription = description || siteConfig.description;
  const pageUrl = `${siteConfig.url}/${lang}${path}`;

  return {
    title: pageTitle,
    description: pageDescription,
    keywords: siteConfig.keywords,
    authors: [{ name: siteConfig.author }],
    creator: siteConfig.author,
    publisher: siteConfig.name,
    robots: noIndex ? 'noindex, nofollow' : 'index, follow',

    // OpenGraph
    openGraph: {
      type: 'website',
      locale: localeNames[lang].og,
      url: pageUrl,
      title: pageTitle,
      description: pageDescription,
      siteName: siteConfig.name,
      images: [
        {
          url: `${siteConfig.url}${image}`,
          width: 1200,
          height: 630,
          alt: pageTitle,
        },
      ],
    },

    // Twitter
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: pageDescription,
      images: [`${siteConfig.url}${image}`],
      creator: siteConfig.social.twitter,
    },

    // Additional meta tags
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: 'any' },
        { url: '/icon.png', sizes: '512x512', type: 'image/png' },
      ],
      apple: [{ url: '/apple-icon.png', sizes: '180x180' }],
      shortcut: [{ url: '/favicon.ico' }],
    },

    alternates: {
      canonical: pageUrl,
      languages: Object.fromEntries(
        locales.map((l) => [localeNames[l].htmlLang, `${siteConfig.url}/${l}${path}`]),
      ),
    },

    // Verification (add your codes when available)
    verification: {
      google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
      // yandex: '',
      // other: {},
    },
  };
}

/**
 * Structured data for organization (JSON-LD)
 */
export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    logo: `${siteConfig.url}/brand/future-tech-logo.png`,
    email: 'minervaenergyid@gmail.com',
    telephone: '+62-823-1287-2177',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Garuda Spark Innovation Hub, Biomedical Campus, BSD City, Sampora, Cisauk',
      addressLocality: 'Kabupaten Tangerang',
      addressRegion: 'Banten',
      addressCountry: 'ID',
    },
    sameAs: [
      // Add your social media URLs here
      'https://linkedin.com/company/minerva-energy',
      'https://twitter.com/minervaenergy',
    ],
  };
}
