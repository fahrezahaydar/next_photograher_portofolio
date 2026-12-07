import { aboutBio } from '@/content/about';
import { Section } from '@/components/ui/Section';
import { Shell } from '@/components/ui/Shell';

export function AboutBiography() {
  return (
    <Section id="biography" className="border-t border-ink-12">
      <Shell>
        <h2 className="type-h3 text-white">{aboutBio.title}</h2>
        <div className="mt-6 max-w-6xl space-y-4">
          {aboutBio.paragraphs.map((paragraph) => (
            <p key={paragraph} className="type-body text-grey-70">
              {paragraph}
            </p>
          ))}
        </div>
      </Shell>
    </Section>
  );
}
