import Link from 'next/link';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';
import type { IconName } from '@/types';
import { Icon } from './Icon';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'nav' | 'cta' | 'action' | 'service';

type ButtonStyleOptions = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-purple-55 text-white hover:bg-purple-60',
  secondary: 'border border-white/10 bg-ink-12 text-white hover:bg-ink-15',
  outline: 'border border-ink-20 text-white hover:border-grey-50',
  ghost: 'text-grey-70 hover:text-white',
};

const sizes: Record<ButtonSize, string> = {
  sm: 'h-10 px-4 text-sm',
  md: 'h-12 px-5',
  lg: 'h-[59px] px-6',
  nav: 'h-[49px] px-5 3xl:h-[59px] 3xl:px-6',
  cta: 'h-[48px] px-5 md:h-[66px] md:px-8',
  action: 'h-[49px] px-6 text-sm md:h-[63px] md:text-base 3xl:text-[18px]',
  service: 'h-12 w-20 rounded-full md:h-14 md:w-[104px] 3xl:h-[66px] 3xl:w-[130px]',
};

export function buttonStyles({
  variant = 'primary',
  size = 'md',
  className,
}: ButtonStyleOptions = {}): string {
  return cn(
    'type-button inline-flex items-center justify-center gap-2 rounded-[2px] font-medium transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50',
    variants[variant],
    sizes[size],
    className,
  );
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: IconName;
};

export function Button({
  children,
  className,
  variant,
  size,
  icon,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button type={type} className={buttonStyles({ variant, size, className })} {...props}>
      {children}
      {icon ? <Icon name={icon} className="h-4 w-4" /> : null}
    </button>
  );
}

type LinkButtonProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: IconName;
  iconPosition?: 'left' | 'right';
  className?: string;
  target?: string;
  rel?: string;
  'aria-label'?: string;
  onClick?: () => void;
};

function isExternalHref(href: string): boolean {
  return /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(href);
}

export function LinkButton({
  href,
  children,
  variant,
  size,
  icon,
  iconPosition = 'right',
  className,
  target,
  rel,
  'aria-label': ariaLabel,
  onClick,
}: LinkButtonProps) {
  const content = (
    <>
      {icon && iconPosition === 'left' ? <Icon name={icon} className="h-4 w-4" /> : null}
      {children}
      {icon && iconPosition === 'right' ? <Icon name={icon} className="h-4 w-4" /> : null}
    </>
  );

  const classes = buttonStyles({ variant, size, className });

  if (isExternalHref(href)) {
    return (
      <a
        href={href}
        className={classes}
        target={target}
        rel={target === '_blank' ? (rel ?? 'noreferrer') : rel}
        aria-label={ariaLabel}
        onClick={onClick}
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={classes}
      target={target}
      rel={rel}
      aria-label={ariaLabel}
      onClick={onClick}
    >
      {content}
    </Link>
  );
}
