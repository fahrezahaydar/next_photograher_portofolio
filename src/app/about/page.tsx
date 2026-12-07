import type { Metadata } from 'next';
import { AboutHero } from '@/components/sections/AboutHero';
import { AboutBiography } from '@/components/sections/AboutBiography';
import { AboutTimeline } from '@/components/sections/AboutTimeline';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { StructuredData } from '@/components/StructuredData';
import { testimonials } from '@/content/testimonials';
import { breadcrumbSchema, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'About Me',
  description:
    'Meet Damien Braun, a photographer with over 15 years of experience in portrait, event, and commercial photography.',
  path: '/about/',
});

export default function AboutPage() {
  return (
    <>
      <StructuredData
        id="about-breadcrumb"
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'About Me', path: '/about/' },
        ])}
      />
      <AboutHero />
      <AboutBiography />
      <AboutTimeline />
      <TestimonialsSection testimonials={testimonials} />
    </>
  );
}
