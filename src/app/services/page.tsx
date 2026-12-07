import type { Metadata } from 'next';
import { FaqSection } from '@/components/sections/FaqSection';
import { HeroMedia } from '@/components/sections/HeroMedia';
import { PageIntro } from '@/components/sections/PageIntro';
import { ServiceCategorySection } from '@/components/sections/ServiceCategorySection';
import { StructuredData } from '@/components/StructuredData';
import { faqs } from '@/content/faqs';
import { serviceCategories, servicesHero } from '@/content/services';
import { breadcrumbSchema, faqSchema, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Photography Services & Pricing',
  description: 'Portrait, event, and commercial photography services and packages by Damien Braun.',
  path: '/services/',
});

export default function ServicesPage() {
  return (
    <>
      <StructuredData
        id="services-breadcrumb"
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services/' },
        ])}
      />
      <StructuredData id="services-faq" data={faqSchema(faqs)} />

      <PageIntro eyebrow={servicesHero.eyebrow} title={servicesHero.title} body={servicesHero.body}>
        <HeroMedia
          image={servicesHero.image}
          scrollLabel={servicesHero.scrollLabel}
          scrollHref="#portrait"
        />
      </PageIntro>

      {serviceCategories.map((category) => (
        <ServiceCategorySection key={category.slug} category={category} />
      ))}

      <FaqSection faqs={faqs} />
    </>
  );
}
