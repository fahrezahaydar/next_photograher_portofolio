import { homeHero } from '@/content/home';
import { marqueeItems } from '@/content/site';
import { media } from '@/content/media';
import { LinkButton } from '@/components/ui/Button';
import { Photo } from '@/components/ui/Photo';
import { Shell } from '@/components/ui/Shell';
import { CategoryMarquee } from '@/components/layout/CategoryMarquee';

function HeroRings() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 900 520"
      className="pointer-events-none absolute top-0 left-1/2 hidden h-[520px] w-[900px] -translate-x-1/2 text-ink-12 md:block"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
    >
      <circle cx="450" cy="190" r="90" />
      <circle cx="450" cy="190" r="160" />
      <circle cx="450" cy="190" r="230" />
      <circle cx="450" cy="190" r="300" />
    </svg>
  );
}

export function HomeHero() {
  return (
    <section className="relative overflow-hidden">
      <HeroRings />
      <Shell className="relative z-10 pt-10 md:pt-16">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <p className="type-eyebrow text-grey-50">{homeHero.eyebrow}</p>
            <h1 className="type-display mt-3 text-balance text-white">{homeHero.title}</h1>
          </div>

          <div className="lg:justify-self-end">
            <div className="flex items-center gap-4">
              <span className="text-[28px] leading-[1.35] font-semibold text-white uppercase md:text-[48px] 3xl:text-[58px]">
                {homeHero.cta.lineOne}
              </span>
              <LinkButton
                href={homeHero.cta.href}
                variant="primary"
                size="cta"
                icon="arrow-up-right"
                aria-label="Let’s work together"
                className="w-[80px] rounded-full md:w-[130px] [&>svg]:h-5 [&>svg]:w-5"
              >
                <span className="sr-only">Let’s work together</span>
              </LinkButton>
            </div>
            <p className="text-[28px] leading-[1.35] font-semibold text-white uppercase md:text-[48px] 3xl:text-[58px]">
              {homeHero.cta.lineTwo}
            </p>
          </div>
        </div>
      </Shell>

      <CategoryMarquee items={marqueeItems} className="mt-10" />

      <Shell>
        <Photo
          image={media.homeHeroDesktop}
          mobile={media.homeHeroMobile}
          priority
          sizes="(min-width: 1920px) 1596px, 100vw"
        />
      </Shell>
    </section>
  );
}
