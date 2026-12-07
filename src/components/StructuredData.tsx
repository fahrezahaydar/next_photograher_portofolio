import { jsonLd } from '@/lib/seo';

type StructuredDataProps = {
  data: unknown;
  id?: string;
};

export function StructuredData({ data, id }: StructuredDataProps) {
  return (
    <script id={id} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(data) }} />
  );
}
