import { aboutHero } from '@/content/about';
import { aboutStats } from '@/content/site';
import { Shell } from '@/components/ui/Shell';
import { StatGrid } from '@/components/ui/StatGrid';
import { HeroMedia } from './HeroMedia';

export function AboutHero() {
  return (
    <section className="pt-10 md:pt-16">
      <Shell>
        <p className="type-eyebrow text-grey-50">{aboutHero.eyebrow}</p>
        <h1 className="type-h2 mt-4 text-balance text-white">{aboutHero.title}</h1>
        <StatGrid stats={aboutStats} className="mt-8" />
      </Shell>

      <Shell>
        <HeroMedia
          image={aboutHero.image}
          mobileImage={aboutHero.mobileImage}
          scrollLabel={aboutHero.scrollLabel}
          scrollHref="#biography"
        />
      </Shell>
    </section>
  );
}
