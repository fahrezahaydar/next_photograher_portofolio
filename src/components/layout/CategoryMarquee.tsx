import { cn } from '@/lib/cn';
import { Icon } from '@/components/ui/Icon';

type CategoryMarqueeProps = {
  items: readonly string[];
  className?: string;
};

export function CategoryMarquee({ items, className }: CategoryMarqueeProps) {
  return (
    <div
      className={cn('marquee border-y border-ink-12', className)}
      role="region"
      aria-label="Photography categories"
    >
      <div className="marquee-track py-4 md:py-5">
        {[0, 1].map((group) => (
          <div
            key={group}
            aria-hidden={group === 1}
            className="flex shrink-0 items-center gap-8 pr-8 md:gap-12 md:pr-12"
          >
            {items.map((item) => (
              <div
                key={`${group}-${item}`}
                className="flex items-center gap-1.5 text-[14px] font-normal tracking-[0.02em] whitespace-nowrap text-grey-70 uppercase 3xl:gap-2.5 3xl:text-[18px]"
              >
                <Icon name="sparkle" className="h-[30px] w-[30px] text-white 3xl:h-10 3xl:w-10" />
                {item}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
