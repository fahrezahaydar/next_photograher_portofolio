'use client';

import type { PortfolioProject } from '@/types';
import { Icon } from '@/components/ui/Icon';
import { Photo } from '@/components/ui/Photo';

type ProjectCardProps = {
  project: PortfolioProject;
  onOpen: () => void;
};

export function ProjectCard({ project, onOpen }: ProjectCardProps) {
  return (
    <article className="group">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`View ${project.title}`}
        className="block w-full cursor-pointer text-left"
      >
        <span className="block aspect-[358/353] overflow-hidden rounded-[16px] bg-ink-06 md:aspect-[406/428] 3xl:aspect-[499/519] 3xl:rounded-[20px]">
          <Photo
            image={project.image}
            sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            style={{ height: '100%' }}
          />
        </span>
      </button>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-base font-medium text-grey-80 md:text-lg 3xl:text-xl">
            {project.title}
          </h3>
          <p className="mt-0.5 text-sm text-grey-50 md:text-base 3xl:text-[18px]">{project.date}</p>
        </div>
        <button
          type="button"
          onClick={onOpen}
          className="inline-flex h-7 w-[123px] shrink-0 cursor-pointer items-center justify-center gap-1 border border-ink-20 text-sm font-medium whitespace-nowrap text-grey-95 uppercase transition-colors hover:border-grey-50 3xl:h-[37px] 3xl:w-[159px] 3xl:gap-2 3xl:text-[18px]"
        >
          View Project
          <Icon name="arrow-up-right" className="h-5 w-5 3xl:h-6 3xl:w-6" />
        </button>
      </div>
    </article>
  );
}
