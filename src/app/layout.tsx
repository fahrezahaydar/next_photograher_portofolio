import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { StructuredData } from '@/components/StructuredData';
import {
  siteDescription,
  siteName,
  siteOgImage,
  siteRole,
  siteTitle,
  siteUrl,
} from '@/content/site';
import { asset } from '@/lib/paths';
import { professionalServiceSchema, websiteSchema } from '@/lib/seo';
import './globals.css';

const manrope = localFont({
  src: '../fonts/manrope-latin.woff2',
  weight: '200 800',
  style: 'normal',
  display: 'swap',
  variable: '--font-manrope',
});

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const defaultImage = `${siteUrl}${asset(siteOgImage)}`;

export const metadata: Metadata = {
  metadataBase: new URL(`${siteUrl}${basePath}/`),
  title: {
    default: siteTitle,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  applicationName: siteName,
  authors: [{ name: siteName }],
  creator: siteName,
  publisher: siteName,
  category: siteRole,
  icons: {
    icon: [
      { url: asset('favicon.ico'), sizes: 'any' },
      { url: asset('favicon.svg'), type: 'image/svg+xml' },
      { url: asset('icons/icon-192.png'), sizes: '192x192', type: 'image/png' },
      { url: asset('icons/icon-512.png'), sizes: '512x512', type: 'image/png' },
    ],
    apple: asset('icons/icon-192.png'),
  },
  manifest: asset('manifest.json'),
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    type: 'website',
    siteName,
    locale: 'en_US',
    title: siteTitle,
    description: siteDescription,
    url: `${siteUrl}${basePath}/`,
    images: [{ url: defaultImage, width: 1200, height: 630, alt: siteTitle }],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
    images: [defaultImage],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'dark',
  themeColor: '#070708',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={manrope.variable}>
      <body className="font-sans">
        <StructuredData id="organization-schema" data={professionalServiceSchema()} />
        <StructuredData id="website-schema" data={websiteSchema()} />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:rounded-[2px] focus:bg-purple-55 focus:px-4 focus:py-2 focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
