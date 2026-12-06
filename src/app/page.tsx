import { siteDescription, siteName } from '@/content/site';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export default function Home() {
  return (
    <section className="shell flex min-h-screen flex-col justify-center py-24">
      <p className="text-xs font-medium tracking-[0.18em] text-purple-55 uppercase">
        Phase 0 scaffold
      </p>
      <h1 className="mt-6 max-w-4xl text-5xl font-semibold tracking-tight text-balance md:text-6xl 3xl:text-7xl">
        {siteName}
      </h1>
      <p className="mt-6 max-w-xl text-base leading-relaxed text-grey-70">{siteDescription}</p>
      <div className="mt-10 flex flex-wrap items-center gap-3 text-sm text-grey-50">
        <span className="rounded-full border border-ink-20 px-4 py-2">
          Next.js 16 · React 19 · Tailwind v4
        </span>
        <span className="rounded-full border border-ink-20 px-4 py-2">
          Static export · {basePath || '/'}
        </span>
      </div>
    </section>
  );
}
