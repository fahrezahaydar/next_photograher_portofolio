import type { Metadata } from 'next';
import { HomeHero } from '@/components/sections/HomeHero';
import { HomeAboutPreview } from '@/components/sections/HomeAboutPreview';
import { HomeServicesPreview } from '@/components/sections/HomeServicesPreview';
import { HomePortfolioPreview } from '@/components/sections/HomePortfolioPreview';
import { FaqSection } from '@/components/sections/FaqSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { faqs } from '@/content/faqs';
import { testimonials } from '@/content/testimonials';
import { absoluteUrl } from '@/lib/seo';

export const metadata: Metadata = {
  alternates: {
    canonical: absoluteUrl('/'),
  },
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeAboutPreview />
      <HomeServicesPreview />
      <HomePortfolioPreview />
      <FaqSection faqs={faqs} />
      <TestimonialsSection testimonials={testimonials} />
    </>
  );
}
