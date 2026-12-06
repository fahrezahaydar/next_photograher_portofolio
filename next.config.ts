import type { NextConfig } from 'next';

const rawBase = process.env.BASE_PATH ?? '/next_photograher_portofolio';
const basePath = rawBase === '/' ? '' : rawBase.replace(/\/+$/, '');
const siteUrl = (process.env.SITE_URL ?? 'https://fahrezahaydar.github.io').replace(/\/+$/, '');

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  ...(basePath ? { basePath } : {}),
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_SITE_URL: siteUrl,
  },
  cacheComponents: false,
  partialPrefetching: false,
};

export default nextConfig;
