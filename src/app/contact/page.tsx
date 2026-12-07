import type { Metadata } from 'next';
import { ContactFormSection } from '@/components/sections/ContactFormSection';
import { ContactInfo } from '@/components/sections/ContactInfo';
import { HeroMedia } from '@/components/sections/HeroMedia';
import { PageIntro } from '@/components/sections/PageIntro';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { StructuredData } from '@/components/StructuredData';
import { SocialLinks } from '@/components/ui/SocialLinks';
import { contactHero } from '@/content/contact';
import { socialLinks } from '@/content/site';
import { testimonials } from '@/content/testimonials';
import { breadcrumbSchema, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Contact',
  description: 'Get in touch with Damien Braun for portrait, event, and commercial photography.',
  path: '/contact/',
});

export default function ContactPage() {
  return (
    <>
      <StructuredData
        id="contact-breadcrumb"
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact/' },
        ])}
      />
      <PageIntro eyebrow={contactHero.eyebrow} title={contactHero.title} body={contactHero.body}>
        <SocialLinks links={socialLinks} grouped className="mt-6" />
        <HeroMedia
          image={contactHero.image}
          mobileImage={contactHero.mobileImage}
          scrollLabel={contactHero.scrollLabel}
          scrollHref="#contact-info"
        />
      </PageIntro>

      <ContactInfo />
      <ContactFormSection />
      <TestimonialsSection testimonials={testimonials} />
    </>
  );
}
