import { homePortfolio } from '@/content/home';
import { homePortfolioProjects } from '@/content/portfolio';
import { ProjectCarousel } from './ProjectCarousel';

export function HomePortfolioPreview() {
  return (
    <ProjectCarousel
      id="portfolio"
      eyebrow={homePortfolio.eyebrow}
      eyebrowClassName="text-[14px] font-semibold tracking-[0.04em] md:text-[16px] 3xl:text-[20px]"
      title={homePortfolio.title}
      titleClassName="uppercase leading-[1.36]"
      projects={homePortfolioProjects}
      viewAllHref={homePortfolio.viewAllHref}
      viewAllLabel={homePortfolio.viewAllLabel}
    />
  );
}
