import { cn } from '@/lib/cn';
import type { Stat } from '@/types';

type StatGridProps = {
  stats: readonly Stat[];
  className?: string;
};

export function StatGrid({ stats, className }: StatGridProps) {
  return (
    <dl className={cn('grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 xl:grid-cols-6', className)}>
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="flex flex-col rounded-card border border-ink-12 bg-ink-06 px-4 py-5 md:px-5 md:py-6"
        >
          <dt className="order-2 mt-2 text-xs leading-snug text-grey-50 md:text-sm">
            {stat.label}
          </dt>
          <dd className="order-1 text-[28px] leading-none font-semibold text-white md:text-[34px] 3xl:text-[48px]">
            {stat.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
