# Next Photographer Portfolio

Static photographer portfolio built from the FigCraft design in
`docs/portofolio.figcraft`.

- **Live URL:** `https://fahrezahaydar.github.io/next_photograher_portofolio/`
- **Repository:** `fahrezahaydar/next_photograher_portofolio`
- **Base path:** `/next_photograher_portofolio/`

The repository and base path intentionally keep the spelling **`photograher`**
and **`portofolio`** so they match the GitHub repository URL.

## Stack

| Concern      | Choice                                     |
| ------------ | ------------------------------------------ |
| Framework    | Next.js 16 App Router                      |
| UI runtime   | React 19                                   |
| Language     | TypeScript                                 |
| Styling      | Tailwind CSS v4                            |
| Rendering    | Static export (`output: 'export'`)         |
| Deployment   | GitHub Pages via GitHub Actions            |
| Fonts        | Self-hosted Manrope                        |
| Images       | Local WebP with responsive `srcset`        |
| Icons        | Inline SVG                                 |
| Contact form | Client-side validation + `mailto:` handoff |

## Pages

| Route           | Content                                                     |
| --------------- | ----------------------------------------------------------- |
| `/`             | Hero, about preview, services, portfolio, FAQ, testimonials |
| `/about/`       | Hero + stats, biography, timeline, testimonials             |
| `/portfolio/`   | Hero, client logos, 3 project categories, FAQ, testimonials |
| `/services/`    | Hero, 3 service categories, pricing packages, FAQ           |
| `/contact/`     | Hero, contact info, validated contact form, testimonials    |
| `/unavailable/` | Styled stub for destinations that do not exist yet          |
| `404`           | Custom not-found page                                       |

No blog, CMS, backend, or project detail routes.

## Development

```bash
npm install
npm run dev
```

The app is served under:

```text
http://localhost:3000/next_photograher_portofolio/
```

## Scripts

```bash
npm run dev          # local development
npm run build        # static export to out/
npm run lint         # ESLint
npm run check        # TypeScript
npm run format       # Prettier
npm run format:check # Prettier check
```

## Environment

Copy `.env.example` to `.env.local` only if you need to override the defaults:

```bash
BASE_PATH=/next_photograher_portofolio
SITE_URL=https://fahrezahaydar.github.io
```

Both values are also injected by the GitHub Actions workflow.

## Static export

`next.config.ts` uses:

- `output: 'export'`
- `trailingSlash: true`
- `images.unoptimized: true`
- `BASE_PATH` and `SITE_URL` from environment variables

The build writes `out/` with:

- `index.html`
- page directories
- `404.html`
- `sitemap.xml`
- `robots.txt`
- `manifest.json`
- `.nojekyll`

## Project structure

```text
src/
├── app/                 routes, metadata, sitemap, robots, 404
├── components/
│   ├── layout/          header, mobile navigation, footer, marquee
│   ├── sections/        page sections and interactive islands
│   └── ui/              buttons, icons, photo, cards, accordion
├── content/             typed site content and media manifest
├── fonts/               Manrope + OFL license
├── lib/                 paths, class helper, SEO/JSON-LD
└── types.ts
public/
├── icons/               PWA icons
├── images/              optimized WebP, client logos, brand SVGs, OG image
├── favicon.*
├── manifest.json
└── .nojekyll
scripts/
└── prepare-images.mjs   one-time FigCraft asset processing
```

## Design source and assets

The FigCraft file and raw exported assets live locally under `docs/`, which is
ignored by Git:

```text
docs/portofolio.figcraft
docs/_assets_raw/
```

Do not commit or edit the `.figcraft` file.

The optimized images in `public/images/` were produced from the FigCraft
originals with `scripts/prepare-images.mjs`. If the raw exports are present,
regenerate them with:

```bash
node scripts/prepare-images.mjs
```

The script:

- creates responsive WebP sizes,
- preserves alpha for masked hero composites,
- writes `src/content/media.ts`,
- copies client logo SVGs.

## Content notes

- Contact details are fictitious placeholders ending in `xxx`:
  - `hello@damienbraun.xxx`
  - `+1 555 000 0xxx`
- FAQ answers and the 12 testimonials are written for this implementation.
- `/unavailable/` is used for destinations that do not exist yet:
  - Download CV
  - Terms & Conditions
  - Privacy Policy
- Template photography and client logos are placeholders. Confirm licensing or
  replace them with licensed assets before production use.

## Accessibility and SEO

- Skip link and visible focus states.
- One `h1` per page and correct heading order.
- Native dialogs for project and testimonial lightboxes.
- Keyboard support for the mobile drawer, FAQ, carousels, and forms.
- Canonical URLs, Open Graph, Twitter cards, WebSite/ProfessionalService
  JSON-LD, breadcrumbs, and FAQPage JSON-LD.
- Sitemap excludes `/unavailable/`; robots disallows it.
- Self-hosted fonts; no external font or image requests.

## Lighthouse

Measured against the static export under the production base path:

| Page      | Performance | Accessibility | Best Practices | SEO |
| --------- | ----------: | ------------: | -------------: | --: |
| Home      |          96 |           100 |            100 | 100 |
| About     |          98 |           100 |            100 | 100 |
| Portfolio |          97 |           100 |            100 | 100 |
| Services  |          99 |           100 |            100 | 100 |
| Contact   |          98 |           100 |            100 | 100 |

## Deployment

The workflow is at `.github/workflows/deploy.yml`.

1. Push the repository to GitHub on `main`.
2. Open **Settings → Pages** and set the source to **GitHub Actions**.
3. Run the workflow or push to `main`.
4. Verify the live URL.

The workflow runs:

- `npm ci`
- `npm run check`
- `npm run lint`
- `npm run build`
- uploads `out/` to GitHub Pages

`out/.nojekyll` is included in the artifact.
