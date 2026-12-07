import { cn } from '@/lib/cn';
import type { Testimonial } from '@/types';
import { Icon } from './Icon';
import { SocialLinks } from './SocialLinks';

type TestimonialCardProps = {
  testimonial: Testimonial;
  className?: string;
};

export function TestimonialCard({ testimonial, className }: TestimonialCardProps) {
  return (
    <article
      className={cn(
        'relative flex h-full min-h-[228px] flex-col overflow-hidden rounded-[10px] border border-ink-12 bg-ink-06 p-6 md:min-h-[263px] md:rounded-[10px] md:p-[30px] 3xl:min-h-[322px] 3xl:rounded-[12px] 3xl:p-10',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-40 h-80 w-80 rounded-full bg-purple-55/[0.06] blur-2xl"
      />

      <div className="relative flex items-start justify-between gap-4">
        <div>
          <h3 className="text-base font-medium text-grey-90 md:text-lg 3xl:text-xl">
            {testimonial.name}
          </h3>
          <p className="mt-1 text-sm text-grey-40 md:text-base 3xl:text-[18px]">
            {testimonial.location}
          </p>
        </div>
        <SocialLinks links={testimonial.socials} grouped compact className="shrink-0" />
      </div>

      <div
        className="relative mt-5 flex items-center gap-1 md:mt-6 3xl:mt-[30px] 3xl:gap-[5px]"
        role="img"
        aria-label={`${testimonial.rating} out of 5 stars`}
      >
        {Array.from({ length: 5 }, (_, index) => (
          <Icon
            key={index}
            name="star"
            className={cn(
              'h-5 w-5 3xl:h-6 3xl:w-6',
              index < testimonial.rating ? 'text-star' : 'text-ink-20',
            )}
          />
        ))}
      </div>

      <blockquote className="relative mt-5 text-base leading-[1.5] font-medium text-grey-90 md:mt-6 md:text-lg 3xl:mt-[30px] 3xl:text-xl">
        “{testimonial.quote}”
      </blockquote>
    </article>
  );
}
