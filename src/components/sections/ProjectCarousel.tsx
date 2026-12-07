'use client';

import { useEffect, useRef, useState } from 'react';
import type { PortfolioProject } from '@/types';
import { ArrowControls } from '@/components/ui/ArrowControls';
import { LinkButton } from '@/components/ui/Button';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Shell } from '@/components/ui/Shell';
import { cn } from '@/lib/cn';
import { ProjectCard } from './ProjectCard';
import { ProjectLightbox } from './ProjectLightbox';

type ProjectCarouselProps = {
  id: string;
  title: string;
  projects: readonly PortfolioProject[];
  eyebrow?: string;
  eyebrowClassName?: string;
  titleClassName?: string;
  viewAllHref?: string;
  viewAllLabel?: string;
  categoryTitle?: string;
  className?: string;
};

export function ProjectCarousel({
  id,
  title,
  projects,
  eyebrow,
  eyebrowClassName,
  titleClassName,
  viewAllHref,
  viewAllLabel,
  categoryTitle,
  className,
}: ProjectCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const updateArrows = () => {
    const track = trackRef.current;
    if (!track) return;
    setCanPrev(track.scrollLeft > 8);
    setCanNext(track.scrollLeft < track.scrollWidth - track.clientWidth - 8);
  };

  useEffect(() => {
    updateArrows();
    const handleResize = () => updateArrows();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const scrollByCard = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(track).columnGap || '16') || 16;
    const distance = card ? card.getBoundingClientRect().width + gap : track.clientWidth;
    track.scrollBy({ left: direction * distance, behavior: 'smooth' });
  };

  const controls = (
    <ArrowControls
      label={title}
      grouped
      iconClassName="h-7 w-7 3xl:h-[34px] 3xl:w-[34px]"
      onPrev={() => scrollByCard(-1)}
      onNext={() => scrollByCard(1)}
      prevDisabled={!canPrev}
      nextDisabled={!canNext}
    />
  );

  return (
    <Section id={id} className={cn(className)}>
      <Shell>
        <SectionHeading
          eyebrow={eyebrow}
          eyebrowClassName={eyebrowClassName}
          title={title}
          titleClassName={titleClassName}
          className="border-b border-ink-12 pb-8 md:pb-10"
          actions={
            <>
              <div className="hidden lg:block">{controls}</div>
              {viewAllHref && viewAllLabel ? (
                <LinkButton
                  href={viewAllHref}
                  variant="secondary"
                  size="nav"
                  className="rounded-[8px] 3xl:rounded-[10px]"
                  icon="arrow-right"
                >
                  {viewAllLabel}
                </LinkButton>
              ) : null}
            </>
          }
        />

        <div
          ref={trackRef}
          onScroll={updateArrows}
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:gap-[30px] 3xl:gap-[50px]"
        >
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="w-full shrink-0 snap-start md:w-[calc((100%-30px)/2)] xl:w-[calc((100%-60px)/3)] 3xl:w-[calc((100%-100px)/3)]"
            >
              <ProjectCard project={project} onOpen={() => setSelected(index)} />
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-center lg:hidden">{controls}</div>
      </Shell>

      <ProjectLightbox
        projects={projects}
        index={selected}
        categoryTitle={categoryTitle}
        onClose={() => setSelected(null)}
        onIndexChange={setSelected}
      />
    </Section>
  );
}
