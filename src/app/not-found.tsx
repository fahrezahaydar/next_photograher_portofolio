import type { Metadata } from 'next';
import { LinkButton } from '@/components/ui/Button';
import { Shell } from '@/components/ui/Shell';

export const metadata: Metadata = {
  title: 'Page not found',
};

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center py-20">
      <Shell>
        <p className="type-eyebrow text-purple-55">404</p>
        <h1 className="type-display mt-5 max-w-4xl text-balance">Page not found.</h1>
        <p className="type-body mt-6 max-w-xl text-grey-70">
          The page you are looking for does not exist or has moved.
        </p>
        <LinkButton href="/" variant="primary" className="mt-8">
          Back to Home
        </LinkButton>
      </Shell>
    </section>
  );
}
