import type { Metadata } from 'next';
import {
  contactEmail,
  contactPhone,
  siteDescription,
  siteName,
  siteOgImage,
  siteRole,
  siteTitle,
  siteUrl,
  socialLinks,
} from '@/content/site';
import { asset, withBase } from '@/lib/paths';
import type { Faq } from '@/types';

const defaultImage = siteOgImage;

export function absoluteUrl(path: string): string {
  return `${siteUrl}${withBase(path)}`;
}

export function absoluteAsset(path: string): string {
  return `${siteUrl}${asset(path)}`;
}

type PageMetadataOptions = {
  title: string;
  description?: string;
  path: string;
  imagePath?: string;
  noindex?: boolean;
};

export function pageMetadata({
  title,
  description = siteDescription,
  path,
  imagePath = defaultImage,
  noindex = false,
}: PageMetadataOptions): Metadata {
  const fullTitle = `${title} | ${siteName}`;
  const canonical = absoluteUrl(path);
  const image = absoluteAsset(imagePath);

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical },
    ...(noindex
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {}),
    openGraph: {
      type: 'website',
      title: fullTitle,
      description,
      url: canonical,
      siteName,
      locale: 'en_US',
      images: [{ url: image, width: 1200, height: 630, alt: siteTitle }],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [image],
    },
  };
}

export function professionalServiceSchema() {
  const url = absoluteUrl('/');

  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${url}#organization`,
    name: siteName,
    url,
    description: siteDescription,
    image: absoluteAsset(defaultImage),
    email: contactEmail,
    telephone: contactPhone,
    priceRange: '$$',
    areaServed: 'USA',
    founder: {
      '@type': 'Person',
      name: siteName,
      jobTitle: siteRole,
    },
    sameAs: socialLinks.map((link) => link.href),
  };
}

export function websiteSchema() {
  const url = absoluteUrl('/');

  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${url}#website`,
    name: siteName,
    url,
    description: siteDescription,
    publisher: {
      '@id': `${url}#organization`,
    },
  };
}

export function breadcrumbSchema(items: readonly { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqSchema(faqs: readonly Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/[<>&]/g, (character) => {
    return `\\u${character.charCodeAt(0).toString(16).padStart(4, '0')}`;
  });
}
