import Link from 'next/link';
import { homeAbout } from '@/content/home';
import { contactEmail, contactPhone, contactPhoneHref, socialLinks } from '@/content/site';
import { asset } from '@/lib/paths';
import { LinkButton } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Photo } from '@/components/ui/Photo';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Shell } from '@/components/ui/Shell';
import { SocialLinks } from '@/components/ui/SocialLinks';

export function HomeAboutPreview() {
  return (
    <Section id="about">
      <Shell>
        <SectionHeading
          eyebrow={homeAbout.eyebrow}
          title={homeAbout.title}
          actions={
            <LinkButton href={homeAbout.linkHref} variant="secondary" className="rounded-[2px]">
              {homeAbout.linkLabel}
              <Icon name="arrow-right" className="h-4 w-4" />
            </LinkButton>
          }
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <Photo
            image={homeAbout.image}
            mobile={homeAbout.mobileImage}
            sizes="(min-width: 1024px) 55vw, 100vw"
          />

          <div className="rounded-panel border border-ink-12 bg-ink-06/60 p-6 md:p-8">
            <div className="flex items-center gap-3">
              <img
                src={asset('images/icons/about-star.svg')}
                alt=""
                width={39}
                height={40}
                className="h-6 w-[23px] md:h-10 md:w-[39px]"
              />
              <h3 className="text-xl font-medium text-white md:text-2xl">Introduction</h3>
            </div>
            <p className="type-body mt-4 text-grey-70">{homeAbout.intro}</p>

            <div className="mt-8 border-t border-ink-12 pt-6">
              <div className="flex items-center gap-3">
                <img
                  src={asset('images/icons/about-star.svg')}
                  alt=""
                  width={39}
                  height={40}
                  className="h-6 w-[23px] md:h-10 md:w-[39px]"
                />
                <h3 className="text-xl font-medium text-white md:text-2xl">Contact Information</h3>
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-grey-50 uppercase">Email</p>
                  <Link
                    href={`mailto:${contactEmail}`}
                    className="mt-1 inline-block text-sm text-white underline decoration-white/30 underline-offset-4 hover:decoration-white md:text-base"
                  >
                    {contactEmail}
                  </Link>
                </div>
                <div>
                  <p className="text-xs text-grey-50 uppercase">Phone Number</p>
                  <Link
                    href={contactPhoneHref}
                    className="mt-1 inline-block text-sm text-white underline decoration-white/30 underline-offset-4 hover:decoration-white md:text-base"
                  >
                    {contactPhone}
                  </Link>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-5 3xl:flex-row 3xl:items-center 3xl:justify-between">
              <SocialLinks links={socialLinks} grouped />
              <div className="flex flex-col gap-4 xl:flex-row 3xl:gap-5">
                <LinkButton
                  href="/contact/"
                  variant="secondary"
                  size="action"
                  className="w-full rounded-[8px] md:rounded-[10px] xl:w-[214px]"
                >
                  Let’s Work
                </LinkButton>
                <LinkButton
                  href="/unavailable/"
                  variant="secondary"
                  size="action"
                  className="w-full rounded-[8px] md:rounded-[10px] xl:w-[214px]"
                >
                  Download CV
                </LinkButton>
              </div>
            </div>
          </div>
        </div>
      </Shell>
    </Section>
  );
}
