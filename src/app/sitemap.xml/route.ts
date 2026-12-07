import { siteUrl } from '@/content/site';
import { withBase } from '@/lib/paths';

export const dynamic = 'force-static';

const routes = ['/', '/about/', '/portfolio/', '/services/', '/contact/'] as const;

export function GET() {
  const urls = routes
    .map((path) => `  <url><loc>${siteUrl}${withBase(path)}</loc></url>`)
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml',
    },
  });
}
