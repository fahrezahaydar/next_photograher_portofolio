import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  actions?: ReactNode;
  className?: string;
  eyebrowClassName?: string;
  titleClassName?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  actions,
  className,
  eyebrowClassName,
  titleClassName,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-10',
        className,
      )}
    >
      <div className="min-w-0">
        {eyebrow ? (
          <p className={cn('type-eyebrow text-grey-50', eyebrowClassName)}>{eyebrow}</p>
        ) : null}
        <h2 className={cn('type-h2 mt-3 text-white', titleClassName)}>{title}</h2>
      </div>
      {actions ? <div className="flex shrink-0 items-center gap-3">{actions}</div> : null}
    </div>
  );
}
