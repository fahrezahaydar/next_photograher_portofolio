import type { Metadata } from 'next';
import { ClientLogos } from '@/components/sections/ClientLogos';
import { FaqSection } from '@/components/sections/FaqSection';
import { HeroMedia } from '@/components/sections/HeroMedia';
import { PageIntro } from '@/components/sections/PageIntro';
import { PortfolioCategorySection } from '@/components/sections/PortfolioCategorySection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { StructuredData } from '@/components/StructuredData';
import { faqs } from '@/content/faqs';
import { clientLogos, portfolioCategories, portfolioHero } from '@/content/portfolio';
import { testimonials } from '@/content/testimonials';
import { breadcrumbSchema, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Portfolio',
  description:
    'Explore a portfolio of portrait, event, and commercial photography by Damien Braun.',
  path: '/portfolio/',
});

export default function PortfolioPage() {
  return (
    <>
      <StructuredData
        id="portfolio-breadcrumb"
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Portfolio', path: '/portfolio/' },
        ])}
      />
      <PageIntro
        eyebrow={portfolioHero.eyebrow}
        title={portfolioHero.title}
        body={portfolioHero.body}
      >
        <HeroMedia
          image={portfolioHero.image}
          scrollLabel={portfolioHero.scrollLabel}
          scrollHref="#portraits"
        />
      </PageIntro>

      <ClientLogos logos={clientLogos} />

      {portfolioCategories.map((category) => (
        <PortfolioCategorySection key={category.slug} category={category} />
      ))}

      <FaqSection faqs={faqs} />
      <TestimonialsSection testimonials={testimonials} />
    </>
  );
}
