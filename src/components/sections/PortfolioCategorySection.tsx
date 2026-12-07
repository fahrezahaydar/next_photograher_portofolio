import type { PortfolioCategory } from '@/types';
import { ProjectCarousel } from './ProjectCarousel';

type PortfolioCategorySectionProps = {
  category: PortfolioCategory;
};

export function PortfolioCategorySection({ category }: PortfolioCategorySectionProps) {
  return (
    <ProjectCarousel
      id={category.slug}
      title={category.title}
      projects={category.projects}
      titleClassName="text-[28px] leading-[1.36] font-semibold uppercase md:text-[34px] 3xl:text-[44px]"
      categoryTitle={category.title}
    />
  );
}
