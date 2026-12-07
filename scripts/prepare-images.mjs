import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const raw = path.join(root, 'docs', '_assets_raw');
const publicRoot = path.join(root, 'public', 'images');

const assets = [
  {
    key: 'homeHeroDesktop',
    source: 'composites/home-hero@2x.png',
    output: 'home/hero-desktop',
    widths: [480, 800, 1200, 1596],
    alt: 'A collage of portrait, event, and commercial photography by Damien Braun.',
    alpha: true,
  },
  {
    key: 'homeHeroMobile',
    source: 'composites/home-hero-mobile@2x.png',
    output: 'home/hero-mobile',
    widths: [358, 716],
    alt: 'A collage of portrait, event, and commercial photography by Damien Braun.',
    alpha: true,
  },
  {
    key: 'homeAboutDesktop',
    source: 'composites/home-about@2x.png',
    output: 'home/about-desktop',
    widths: [480, 720, 907],
    alt: 'Damien Braun standing in a field, wearing a white T-shirt and sunglasses.',
    alpha: true,
  },
  {
    key: 'homeAboutMobile',
    source: 'composites/home-about-mobile@2x.png',
    output: 'home/about-mobile',
    widths: [358, 716],
    alt: 'Damien Braun standing in a field, wearing a white T-shirt and sunglasses.',
    alpha: true,
  },
  {
    key: 'aboutHeroDesktop',
    source: 'composites/about-hero-body@2x.png',
    output: 'about/hero-desktop',
    widths: [640, 960, 1280, 1599],
    alt: 'Damien Braun photographing in a field under a cloudy sky.',
    alpha: true,
  },
  {
    key: 'aboutHeroMobile',
    source: 'composites/about-hero-mobile@2x.png',
    output: 'about/hero-mobile',
    widths: [357, 714],
    alt: 'Damien Braun photographing in a field under a cloudy sky.',
    alpha: true,
  },
  {
    key: 'portfolioHero',
    source: 'composites/portfolio-hero@2x.png',
    output: 'portfolio/hero',
    widths: [640, 960, 1280, 1596],
    alt: 'A portrait session in a red-lit alley.',
    alpha: true,
  },
  {
    key: 'servicesHero',
    source: 'composites/services-hero@2x.png',
    output: 'services/hero',
    widths: [640, 960, 1280, 1602],
    alt: 'A photography studio with lights and a white backdrop.',
    alpha: true,
  },
  {
    key: 'contactHeroDesktop',
    source: 'composites/contact-hero@2x.png',
    output: 'contact/hero-desktop',
    widths: [640, 960, 1280, 1662],
    alt: 'Damien Braun holding a camera at golden hour.',
    alpha: true,
  },
  {
    key: 'contactHeroMobile',
    source: 'composites/contact-hero-mobile@2x.png',
    output: 'contact/hero-mobile',
    widths: [357, 714],
    alt: 'Damien Braun holding a camera at golden hour.',
    alpha: true,
  },
  {
    key: 'homeServiceEvents',
    source: '321856cac67268ae.png',
    output: 'home/service-events',
    widths: [640, 960, 1280],
    alt: 'A singer performing on stage in blue light.',
  },
  {
    key: 'homePortfolioFaces',
    source: '9ff3d305ffa586c8.png',
    output: 'home/portfolio-faces',
    widths: [480, 720, 960],
    alt: 'A woman with a headwrap photographed against an orange background.',
  },
  {
    key: 'homePortfolioWedding',
    source: 'c4c251783898aff3.png',
    output: 'home/portfolio-wedding',
    widths: [480, 720, 960],
    alt: 'A bride in an embroidered dress at a jewellery shop.',
  },
  {
    key: 'homePortfolioProduct',
    source: '25bc80f7884fe968.png',
    output: 'home/portfolio-product',
    widths: [480, 720, 960],
    alt: 'A Burberry box on a golden textured surface.',
  },
  {
    key: 'portfolioPortraitsFaces',
    source: '22173828ac2055f5.png',
    output: 'portfolio/portraits/faces-of-resilience',
    widths: [480, 720, 960],
    alt: 'A close-up portrait of a man in a blue hoodie.',
  },
  {
    key: 'portfolioPortraitsInnocence',
    source: '385fa6f524cd5ac7.png',
    output: 'portfolio/portraits/innocence-unveiled',
    widths: [480, 720, 960],
    alt: 'A young girl in traditional dress sitting outdoors.',
  },
  {
    key: 'portfolioPortraitsElegance',
    source: '786925b0c7378d90.png',
    output: 'portfolio/portraits/elegance-in-monochrom',
    widths: [480, 720, 960],
    alt: 'A woman holding an orange against a blue background.',
  },
  {
    key: 'portfolioEventsWedding',
    source: 'a1ca268f91b1ca2d.png',
    output: 'portfolio/events/a-wedding-tale',
    widths: [480, 720, 960],
    alt: 'A bride standing in a doorway.',
  },
  {
    key: 'portfolioEventsCorporate',
    source: '7c1565a8dc8eaf37.png',
    output: 'portfolio/events/corporate-excellence-summit',
    widths: [480, 720, 960],
    alt: 'An audience at a corporate event.',
  },
  {
    key: 'portfolioEventsFestival',
    source: 'a4af67537951c3df.png',
    output: 'portfolio/events/festival-of-colors',
    widths: [480, 720, 960],
    alt: 'A woman covered in coloured powder at a festival.',
  },
  {
    key: 'portfolioCommercialProduct',
    source: '90cd7251db8832c7.png',
    output: 'portfolio/commercial/product-elegance',
    widths: [480, 720, 960],
    alt: 'A leather backpack on a rock.',
  },
  {
    key: 'portfolioCommercialBrand',
    source: '8c0a95c1860e147c.png',
    output: 'portfolio/commercial/brand-storytelling',
    widths: [480, 720, 960],
    alt: 'Colourful sculptural objects and glasses on a pink background.',
  },
  {
    key: 'portfolioCommercialCulinary',
    source: '5200fc14914fbc1a.png',
    output: 'portfolio/commercial/culinary-delights',
    widths: [480, 720, 960],
    alt: 'A chef chopping vegetables on a cutting board.',
  },
  {
    key: 'servicesPortrait',
    source: '8e3793b773d7eec8.png',
    output: 'services/portrait',
    widths: [640, 960, 1280],
    alt: 'A portrait of a woman with blonde hair.',
  },
  {
    key: 'servicesEvents',
    source: 'a798eb349e677646.png',
    output: 'services/events',
    widths: [640, 960, 1280],
    alt: 'A wedding ceremony in a church.',
  },
  {
    key: 'servicesCommercial',
    source: '560af1068a30d5d1.png',
    output: 'services/commercial',
    widths: [640, 960, 1280],
    alt: 'A perfume bottle on pink fabric.',
  },
];

const clients = [
  ['infinity-parker.svg', 'images/clients/infinity-parker.svg'],
  ['omega-million.svg', 'images/clients/omega-million.svg'],
  ['wheelapp.svg', 'images/clients/wheelapp.svg'],
  ['high-country-club.svg', 'images/clients/high-country-club.svg'],
  ['edgekart.svg', 'images/clients/edgekart.svg'],
];

function run(command, args) {
  return execFileSync(command, args, { cwd: root, encoding: 'utf8' });
}

function ensureDir(filePath) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
}

const manifest = {};

for (const asset of assets) {
  const sourcePath = path.join(raw, asset.source);
  if (!fs.existsSync(sourcePath)) {
    throw new Error(`Missing source: ${sourcePath}`);
  }

  const sources = [];
  for (const width of asset.widths) {
    const outputPath = path.join(publicRoot, `${asset.output}-${width}.webp`);
    ensureDir(outputPath);
    const args = [
      sourcePath,
      '-auto-orient',
      '-strip',
      '-resize',
      `${width}x>`,
      '-quality',
      '82',
      '-define',
      'webp:method=6',
      '-define',
      'webp:alpha-quality=90',
      outputPath,
    ];
    run('magick', args);
    const [actualWidth, actualHeight] = run('magick', ['identify', '-format', '%w %h', outputPath])
      .trim()
      .split(/\s+/)
      .map(Number);
    sources.push({
      src: `images/${asset.output}-${width}.webp`,
      width: actualWidth,
      height: actualHeight,
    });
  }

  const largest = sources[sources.length - 1];
  manifest[asset.key] = {
    src: largest.src,
    width: largest.width,
    height: largest.height,
    alt: asset.alt,
    sources: sources.map(({ src, width }) => ({ src, width })),
  };
}

for (const [sourceName, outputName] of clients) {
  const sourcePath = path.join(raw, 'clients', sourceName);
  const outputPath = path.join(root, 'public', outputName);
  ensureDir(outputPath);
  fs.copyFileSync(sourcePath, outputPath);
}

const lines = [
  "import type { MediaImage } from '@/types';",
  '',
  'export const media = {',
  ...Object.entries(manifest).flatMap(([key, image]) => [
    `  ${key}: {`,
    `    src: '${image.src}',`,
    `    width: ${image.width},`,
    `    height: ${image.height},`,
    `    alt: ${JSON.stringify(image.alt)},`,
    '    sources: [',
    ...image.sources.map((source) => `      { src: '${source.src}', width: ${source.width} },`),
    '    ],',
    '  },',
  ]),
  '} as const satisfies Record<string, MediaImage>;',
  '',
];

fs.mkdirSync(path.join(root, 'src', 'content'), { recursive: true });
fs.writeFileSync(path.join(root, 'src', 'content', 'media.ts'), lines.join('\n'));
console.log(`Generated ${Object.keys(manifest).length} media entries.`);
