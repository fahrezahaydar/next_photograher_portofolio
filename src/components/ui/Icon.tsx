import type { ReactNode } from 'react';
import type { IconName } from '@/types';
import { cn } from '@/lib/cn';

const strokeIcons: Partial<Record<IconName, ReactNode>> = {
  'arrow-up-right': <path d="M7 17 17 7M8 7h9v9" />,
  'arrow-left': <path d="m15 18-6-6 6-6" />,
  'arrow-right': <path d="m9 18 6-6-6-6" />,
  'chevron-down': <path d="m6 9 6 6 6-6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  check: <path d="m5 12 4 4L19 6" />,
  menu: <path d="M4 9h16M4 15h10" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  phone: (
    <path d="M6.5 3.5 9 8 7 9.5a12 12 0 0 0 7.5 7.5L16 15l4.5 2.5V21a1.5 1.5 0 0 1-1.6 1.5C10.6 21.9 2.1 13.4 1.5 5.1A1.5 1.5 0 0 1 3 3.5h3.5Z" />
  ),
  location: (
    <>
      <path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
};

const fillIcons: Partial<Record<IconName, ReactNode>> = {
  star: (
    <path d="M12 2.5 14.9 8.4l6.5.9-4.7 4.6 1.1 6.5-5.8-3-5.8 3 1.1-6.5-4.7-4.6 6.5-.9L12 2.5Z" />
  ),
  sparkle: (
    <path d="M12 2c0 5.5 4.5 10 10 10-5.5 0-10 4.5-10 10 0-5.5-4.5-10-10-10 5.5 0 10-4.5 10-10Z" />
  ),
  facebook: (
    <path d="M14 8.6h3V5h-3c-2.2 0-4 1.8-4 4v2H7v3.6h3V22h3.6v-7.4h3l.5-3.6h-3.5V9c0-.2.1-.4.4-.4Z" />
  ),
  twitter: (
    <path d="M22 5.9c-.7.3-1.5.5-2.3.6.8-.5 1.5-1.3 1.8-2.2-.8.5-1.7.8-2.6 1a4.1 4.1 0 0 0-7 3.7A11.6 11.6 0 0 1 3.4 4.7a4.1 4.1 0 0 0 1.3 5.5c-.7 0-1.3-.2-1.9-.5v.1c0 2 1.4 3.7 3.3 4.1-.3.1-.7.1-1 .1-.3 0-.5 0-.8-.1.5 1.6 2 2.8 3.8 2.8A8.3 8.3 0 0 1 2 18.6 11.6 11.6 0 0 0 8.3 20c7.5 0 11.7-6.3 11.7-11.7v-.5c.8-.6 1.5-1.3 2-2Z" />
  ),
  linkedin: (
    <path d="M6.5 8.5H3V21h3.5V8.5ZM4.8 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM21 13.6c0-3.2-1.7-4.7-4-4.7-1.8 0-2.6 1-3.1 1.7V8.5h-3.4V21H14v-6.7c0-1.8.3-3.5 2.5-3.5 2.1 0 2.1 2 2.1 3.6V21H21v-7.4Z" />
  ),
};

type IconProps = {
  name: IconName;
  className?: string;
  strokeWidth?: number;
  title?: string;
};

export function Icon({ name, className, strokeWidth = 1.6, title }: IconProps) {
  const isFilled = name in fillIcons;

  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
      className={cn('shrink-0', className ?? 'h-5 w-5')}
      fill={isFilled ? 'currentColor' : 'none'}
      stroke={isFilled ? 'none' : 'currentColor'}
      strokeWidth={isFilled ? undefined : strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {title ? <title>{title}</title> : null}
      {strokeIcons[name] ?? fillIcons[name]}
    </svg>
  );
}
