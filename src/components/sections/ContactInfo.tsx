import Link from 'next/link';
import { contactInfo } from '@/content/contact';
import { contactEmail, contactPhoneHref, socialLinks } from '@/content/site';
import { Icon } from '@/components/ui/Icon';
import { Section } from '@/components/ui/Section';
import { Shell } from '@/components/ui/Shell';
import { SocialLinks } from '@/components/ui/SocialLinks';

export function ContactInfo() {
  return (
    <Section id="contact-info" className="border-t border-ink-12">
      <Shell>
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <h2 className="type-h3 text-white">{contactInfo.title}</h2>
            <p className="type-body mt-4 max-w-md text-grey-70">{contactInfo.body}</p>
          </div>

          <div>
            <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-10">
              <Link
                href={contactPhoneHref}
                className="inline-flex items-center gap-2 text-base text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white md:text-lg"
              >
                {contactInfo.phone}
                <Icon name="arrow-up-right" className="h-4 w-4" />
              </Link>
              <Link
                href={`mailto:${contactEmail}`}
                className="inline-flex items-center gap-2 text-base text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white md:text-lg"
              >
                {contactInfo.email}
                <Icon name="arrow-up-right" className="h-4 w-4" />
              </Link>
            </div>
            <SocialLinks links={socialLinks} grouped className="mt-6" />
          </div>
        </div>
      </Shell>
    </Section>
  );
}
