import { LinkButton } from './Button';
import { Shell } from './Shell';

export function UnavailableView() {
  return (
    <section className="flex min-h-[70vh] items-center py-20">
      <Shell>
        <p className="type-eyebrow text-purple-55">Unavailable</p>
        <h1 className="type-display mt-5 max-w-4xl text-balance">
          This page is currently unavailable.
        </h1>
        <p className="type-body mt-6 max-w-xl text-grey-70">
          This part of the portfolio isn’t ready yet. In the meantime, explore the work or get in
          touch.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <LinkButton href="/" variant="primary">
            Back to Home
          </LinkButton>
          <LinkButton href="/portfolio/" variant="secondary">
            View Portfolio
          </LinkButton>
          <LinkButton href="/contact/" variant="outline">
            Contact Me
          </LinkButton>
        </div>
      </Shell>
    </section>
  );
}
