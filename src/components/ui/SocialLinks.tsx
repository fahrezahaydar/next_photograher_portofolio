import { cn } from '@/lib/cn';
import type { SocialLink } from '@/types';
import { Icon } from './Icon';

type SocialLinksProps = {
  links: readonly SocialLink[];
  size?: 'sm' | 'md';
  grouped?: boolean;
  compact?: boolean;
  footer?: boolean;
  className?: string;
  linkClassName?: string;
};

export function SocialLinks({
  links,
  size = 'md',
  grouped = false,
  compact = false,
  footer = false,
  className,
  linkClassName,
}: SocialLinksProps) {
  return (
    <ul
      className={cn(
        'flex items-center',
        grouped
          ? compact || footer
            ? 'w-fit gap-2 rounded-full border border-ink-12 bg-ink-03 p-2 md:gap-2 md:p-2 3xl:gap-2.5 3xl:p-2.5'
            : 'w-fit gap-2.5 rounded-full border border-ink-12 bg-ink-03 p-2 md:gap-4 md:p-2.5'
          : 'gap-2',
        className,
      )}
    >
      {links.map((link) => (
        <li key={link.label}>
          <a
            href={link.href}
            target="_blank"
            rel="noreferrer"
            aria-label={link.label}
            className={cn(
              'flex items-center justify-center rounded-full bg-ink-12 text-white transition-colors hover:bg-ink-15',
              grouped
                ? footer
                  ? 'h-[38px] w-[38px] border border-white/10 md:h-[38px] md:w-[38px] 3xl:h-12 3xl:w-12'
                  : compact
                    ? 'h-8 w-8 border border-white/10 md:h-[38px] md:w-[38px] 3xl:h-12 3xl:w-12'
                    : 'h-10 w-10 border border-white/10 md:h-12 md:w-12'
                : size === 'sm'
                  ? 'h-8 w-8'
                  : 'h-10 w-10 3xl:h-12 3xl:w-12',
              linkClassName,
            )}
          >
            <Icon
              name={link.icon}
              className={
                grouped
                  ? footer
                    ? 'h-[18px] w-[18px] md:h-[18px] md:w-[18px] 3xl:h-5 3xl:w-5'
                    : compact
                      ? 'h-4 w-4 md:h-[18px] md:w-[18px] 3xl:h-5 3xl:w-5'
                      : 'h-4 w-4 md:h-5 md:w-5'
                  : size === 'sm'
                    ? 'h-3.5 w-3.5'
                    : 'h-4 w-4'
              }
            />
          </a>
        </li>
      ))}
    </ul>
  );
}
