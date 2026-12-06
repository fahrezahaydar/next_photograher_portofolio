import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="shell flex min-h-screen flex-col justify-center py-24">
      <p className="text-xs font-medium tracking-[0.18em] text-purple-55 uppercase">404</p>
      <h1 className="mt-6 text-4xl font-semibold md:text-5xl">Page not found.</h1>
      <p className="mt-4 max-w-lg text-base leading-relaxed text-grey-70">
        The page you are looking for does not exist or has moved.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex w-fit items-center rounded-sm bg-purple-55 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-purple-60"
      >
        Back to home
      </Link>
    </section>
  );
}
