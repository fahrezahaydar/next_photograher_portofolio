'use client';

import { useState } from 'react';
import { homeService } from '@/content/home';
import { media } from '@/content/media';
import { serviceCategories } from '@/content/services';
import { asset } from '@/lib/paths';
import { ArrowControls } from '@/components/ui/ArrowControls';
import { LinkButton } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Photo } from '@/components/ui/Photo';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Shell } from '@/components/ui/Shell';

export function HomeServicesPreview() {
  const [activeIndex, setActiveIndex] = useState(1);
  const active = serviceCategories[activeIndex];
  const activeImage = active.slug === 'events' ? media.homeServiceEvents : active.image;

  const controls = (
    <ArrowControls
      label="services"
      grouped
      onPrev={() => setActiveIndex((index) => Math.max(0, index - 1))}
      onNext={() => setActiveIndex((index) => Math.min(serviceCategories.length - 1, index + 1))}
      prevDisabled={activeIndex === 0}
      nextDisabled={activeIndex === serviceCategories.length - 1}
    />
  );

  return (
    <Section id="services">
      <Shell>
        <SectionHeading
          eyebrow={homeService.eyebrow}
          eyebrowClassName="text-[14px] font-semibold tracking-[0.04em] md:text-[16px] 3xl:text-[20px]"
          title={homeService.title}
          titleClassName="uppercase leading-[1.36]"
          className="border-b border-ink-12 pb-8 md:pb-10"
          actions={
            <>
              <div className="hidden lg:block">{controls}</div>
              <LinkButton
                href={homeService.viewAllHref}
                variant="secondary"
                size="nav"
                className="rounded-[8px] 3xl:rounded-[10px]"
              >
                {homeService.viewAllLabel}
                <Icon name="arrow-right" className="h-4 w-4" />
              </LinkButton>
            </>
          }
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:items-start">
          <div className="order-2 lg:order-1">
            <div className="flex items-center gap-3 md:gap-[10px] 3xl:gap-4">
              <h3 className="text-[28px] leading-[1.35] font-semibold text-grey-50 uppercase md:text-[34px] 3xl:text-[44px]">
                {active.title.replace(' Photography', '')}
              </h3>
              <LinkButton
                href={`/services/#${active.slug}`}
                variant="primary"
                size="service"
                icon="arrow-up-right"
                aria-label={`View ${active.title}`}
                className="[&>svg]:h-5 [&>svg]:w-5 md:[&>svg]:h-6 md:[&>svg]:w-6 3xl:[&>svg]:h-[30px] 3xl:[&>svg]:w-[30px]"
              >
                <span className="sr-only">View {active.title}</span>
              </LinkButton>
            </div>

            <p className="type-body mt-3 text-grey-50 md:mt-4 3xl:mt-5">{active.description}</p>

            <h4 className="mt-8 text-sm font-medium text-grey-80 md:mt-10 md:text-base 3xl:mt-[50px] 3xl:text-[18px]">
              Service Highlights
            </h4>
            <ul className="mt-2.5 flex flex-col gap-2 md:mt-4 md:gap-2.5 3xl:mt-5">
              {active.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex min-h-[70px] items-center gap-1 rounded-[8px] border border-ink-12 px-3.5 py-3 md:min-h-[62px] md:gap-2.5 md:rounded-[10px] md:px-[18px] md:py-2.5 3xl:min-h-[76px] 3xl:gap-2.5 3xl:rounded-[12px] 3xl:px-5 3xl:py-4"
                >
                  <img
                    src={asset('images/icons/service-highlight.svg')}
                    alt=""
                    width={40}
                    height={40}
                    className="h-[30px] w-[30px] shrink-0 3xl:h-10 3xl:w-10"
                  />
                  <span className="text-sm leading-relaxed tracking-[0.02em] text-grey-70 uppercase md:text-base 3xl:text-[18px]">
                    {highlight}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="order-1 aspect-[358/301] overflow-hidden rounded-[12px_12px_30px_30px] bg-ink-06 md:aspect-[620/562] md:rounded-[20px_20px_20px_100px] lg:order-2 3xl:aspect-[773/625]">
            <Photo
              image={activeImage}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="h-full w-full object-cover"
              style={{ height: '100%' }}
            />
          </div>
        </div>

        <div className="mt-8 flex justify-center lg:hidden">{controls}</div>
      </Shell>
    </Section>
  );
}
