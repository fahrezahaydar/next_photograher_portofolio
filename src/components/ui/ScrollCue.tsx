import { Icon } from './Icon';

type ScrollCueProps = {
  label: string;
  href: string;
};

export function ScrollCue({ label, href }: ScrollCueProps) {
  return (
    <a
      href={href}
      aria-label={label}
      className="group absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 md:p-6"
    >
      <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/15 text-grey-50 transition-colors group-hover:border-white/30 group-hover:text-white md:h-[112px] md:w-[112px] 3xl:h-[137px] 3xl:w-[137px]">
        <Icon name="sparkle" className="h-7 w-7 md:h-10 md:w-10 3xl:h-14 3xl:w-14" />
      </span>
      <span className="max-w-[180px] text-right text-[12px] leading-snug tracking-[0.04em] text-white uppercase md:max-w-[220px] md:text-sm 3xl:text-[18px]">
        {label}
      </span>
    </a>
  );
}
