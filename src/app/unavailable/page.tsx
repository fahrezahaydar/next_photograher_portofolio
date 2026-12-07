import type { Metadata } from 'next';
import { UnavailableView } from '@/components/ui/UnavailableView';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Currently unavailable',
  description: 'This part of the Damien Braun portfolio is currently unavailable.',
  path: '/unavailable/',
  noindex: true,
});

export default function UnavailablePage() {
  return <UnavailableView />;
}
