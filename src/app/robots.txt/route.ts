import { siteUrl } from '@/content/site';
import { asset, withBase } from '@/lib/paths';

export const dynamic = 'force-static';

export function GET() {
  const body = `User-agent: *
Allow: /
Disallow: ${withBase('/unavailable/')}

Sitemap: ${siteUrl}${asset('sitemap.xml')}
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain',
    },
  });
}
