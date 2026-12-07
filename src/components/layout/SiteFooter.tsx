import Link from 'next/link';
import { footerColumns, footerCta, marqueeItems, siteName, socialLinks } from '@/content/site';
import { asset } from '@/lib/paths';
import { LinkButton } from '@/components/ui/Button';
import { SocialLinks } from '@/components/ui/SocialLinks';
import { CategoryMarquee } from './CategoryMarquee';
import { GiantWordmark } from './GiantWordmark';

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-ink-03">
      <GiantWordmark />
      <CategoryMarquee items={marqueeItems} />

      <div className="relative border-b border-ink-12">
        <img
          src={asset('images/brand/d-shape.svg')}
          alt=""
          aria-hidden="true"
          width={200}
          height={200}
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute top-1/2 -left-16 hidden h-[200px] w-[200px] -translate-y-1/2 lg:block"
        />
        <img
          src={asset('images/brand/d-shape.svg')}
          alt=""
          aria-hidden="true"
          width={200}
          height={200}
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute top-1/2 -right-16 hidden h-[200px] w-[200px] -translate-y-1/2 lg:block"
        />

        <div className="shell relative z-10">
          <div className="grid gap-12 py-12 md:py-16 lg:grid-cols-[40.5%_59.5%] lg:gap-0 lg:border-x lg:border-ink-12 lg:py-0">
            <div className="px-6 lg:py-20 lg:pr-0 lg:pl-[60px] 3xl:py-[100px] 3xl:pl-20">
              <p className="text-[14px] font-semibold tracking-[0.04em] text-grey-50 uppercase md:text-[16px] 3xl:text-[20px]">
                {footerCta.eyebrow}
              </p>

              <div className="mt-5 lg:mt-[50px] 3xl:mt-[60px]">
                <div className="flex items-center gap-4">
                  <span className="text-[28px] leading-[1.35] font-semibold text-white md:text-[48px] 3xl:text-[58px]">
                    {footerCta.lineOne}
                  </span>
                  <LinkButton
                    href={footerCta.href}
                    variant="primary"
                    size="service"
                    icon="arrow-up-right"
                    aria-label="Let’s work together"
                    className="[&>svg]:h-5 [&>svg]:w-5 md:[&>svg]:h-6 md:[&>svg]:w-6 3xl:[&>svg]:h-[30px] 3xl:[&>svg]:w-[30px]"
                  >
                    <span className="sr-only">Let’s work together</span>
                  </LinkButton>
                </div>
                <p className="text-[28px] leading-[1.35] font-semibold text-white md:text-[48px] 3xl:text-[58px]">
                  {footerCta.lineTwo}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-x-8 gap-y-10 px-6 md:grid-cols-4 lg:border-l lg:border-ink-12 lg:py-20 lg:pr-[60px] lg:pl-[60px] 3xl:py-[100px] 3xl:pr-20 3xl:pl-20">
              {footerColumns.map((column) => (
                <div key={column.title}>
                  <p className="text-[14px] font-semibold tracking-[0.04em] text-grey-50 uppercase 3xl:text-[20px]">
                    {column.title}
                  </p>
                  <ul className="mt-4 flex flex-col gap-2">
                    {column.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          className="inline-block text-[14px] font-medium text-white uppercase underline decoration-white/20 underline-offset-4 transition-colors hover:decoration-white 3xl:text-[18px]"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="shell flex flex-col gap-5 py-6 md:grid md:grid-cols-3 md:items-center md:py-[34px] 3xl:py-10">
        <div className="order-1 flex flex-wrap items-center gap-3 text-sm text-grey-50 3xl:text-[18px]">
          <Link href="/unavailable/" className="transition-colors hover:text-white">
            Terms &amp; Conditions
          </Link>
          <span aria-hidden="true" className="h-4 w-px bg-ink-20" />
          <Link href="/unavailable/" className="transition-colors hover:text-white">
            Privacy Policy
          </Link>
        </div>

        <p className="order-2 text-sm text-grey-50 md:order-3 md:text-right 3xl:text-[18px]">
          © {year} {siteName} Photography. All rights reserved.
        </p>

        <div className="order-3 md:order-2">
          <SocialLinks links={socialLinks} grouped footer className="mx-auto" />
        </div>
      </div>
    </footer>
  );
}
