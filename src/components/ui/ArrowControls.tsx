import { cn } from '@/lib/cn';
import { Icon } from './Icon';

type ArrowControlsProps = {
  label: string;
  onPrev?: () => void;
  onNext?: () => void;
  prevDisabled?: boolean;
  nextDisabled?: boolean;
  grouped?: boolean;
  iconClassName?: string;
  className?: string;
};

export function ArrowControls({
  label,
  onPrev,
  onNext,
  prevDisabled = false,
  nextDisabled = false,
  grouped = false,
  iconClassName,
  className,
}: ArrowControlsProps) {
  const buttonClass = grouped
    ? 'flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-ink-12 text-white transition-colors hover:bg-ink-15 disabled:pointer-events-none disabled:opacity-40 3xl:h-[62px] 3xl:w-[62px]'
    : 'flex h-11 w-11 items-center justify-center rounded-full border border-ink-20 bg-ink-06 text-white transition-colors hover:bg-ink-15 disabled:pointer-events-none disabled:opacity-40 md:h-[62px] md:w-[62px]';
  const defaultIconClass = grouped ? 'h-7 w-7 3xl:h-[30px] 3xl:w-[30px]' : 'h-4 w-4 md:h-5 md:w-5';
  const iconClass = iconClassName ?? defaultIconClass;

  return (
    <div
      className={cn(
        'flex items-center',
        grouped
          ? 'w-fit gap-3 rounded-full border border-ink-12 bg-ink-03 p-2 3xl:gap-4 3xl:p-2.5'
          : 'gap-2',
        className,
      )}
    >
      <button
        type="button"
        onClick={onPrev}
        disabled={!onPrev || prevDisabled}
        aria-label={`Previous ${label}`}
        className={buttonClass}
      >
        <Icon name="arrow-left" className={iconClass} />
      </button>
      <button
        type="button"
        onClick={onNext}
        disabled={!onNext || nextDisabled}
        aria-label={`Next ${label}`}
        className={buttonClass}
      >
        <Icon name="arrow-right" className={iconClass} />
      </button>
    </div>
  );
}
