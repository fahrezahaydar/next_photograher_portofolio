import { aboutJourney, aboutTimeline } from '@/content/about';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Shell } from '@/components/ui/Shell';

export function AboutTimeline() {
  return (
    <Section id="journey" className="border-t border-ink-12">
      <Shell>
        <SectionHeading eyebrow={aboutJourney.eyebrow} title={aboutJourney.title} />
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {aboutTimeline.map((entry) => (
            <article
              key={entry.year}
              className="relative overflow-hidden rounded-card border border-ink-12 bg-ink-06 p-6 md:p-8"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-4 -bottom-10 text-[160px] leading-none font-semibold text-ink-12 select-none md:text-[220px]"
              >
                D
              </span>
              <h3 className="relative text-3xl leading-none font-medium text-grey-50 uppercase md:text-4xl 3xl:text-[44px]">
                Year – {entry.year}
              </h3>
              <p className="type-body relative mt-5 max-w-xl text-grey-70">{entry.body}</p>
            </article>
          ))}
        </div>
      </Shell>
    </Section>
  );
}
