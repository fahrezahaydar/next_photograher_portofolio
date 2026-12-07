'use client';

import Link from 'next/link';
import { useEffect, useRef, type RefObject } from 'react';
import { mainNav, siteName } from '@/content/site';
import { asset } from '@/lib/paths';
import { cn } from '@/lib/cn';
import { Icon } from '@/components/ui/Icon';
import { LinkButton } from '@/components/ui/Button';

type MobileNavigationProps = {
  open: boolean;
  onClose: () => void;
  pathname: string;
  triggerRef?: RefObject<HTMLButtonElement | null>;
};

export function MobileNavigation({ open, onClose, pathname, triggerRef }: MobileNavigationProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const trigger = triggerRef?.current ?? previousFocusRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const frame = window.requestAnimationFrame(() => closeButtonRef.current?.focus());

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key !== 'Tab' || !containerRef.current) return;

      const focusable = Array.from(
        containerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      trigger?.focus();
    };
  }, [open, triggerRef]);

  if (!open) return null;

  return (
    <div
      ref={containerRef}
      id="mobile-navigation"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      className="fixed inset-0 z-50 flex flex-col bg-ink-03 px-4 py-4 lg:hidden"
    >
      <div className="flex items-center justify-between">
        <Link href="/" onClick={onClose} aria-label="Damien Braun — Home">
          <img
            src={asset('images/brand/damien-mark.svg')}
            alt="Damien Braun"
            width={135}
            height={27}
            className="h-[18px] w-auto"
          />
        </Link>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="flex h-[68px] w-[68px] items-center justify-center rounded-tl-[20px] border-t border-l border-ink-12 text-white"
        >
          <Icon name="close" className="h-6 w-6" />
        </button>
      </div>

      <div className="flex-1" />

      <nav aria-label="Mobile primary" className="flex flex-col gap-2">
        {mainNav.map((item) => {
          const active =
            pathname === item.href.replace(/\/$/, '') || (item.href === '/' && pathname === '/');

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'text-[36px] leading-tight font-semibold transition-colors sm:text-[40px]',
                active ? 'text-white' : 'text-grey-50 hover:text-white',
              )}
            >
              {item.label}
            </Link>
          );
        })}

        <LinkButton
          href="/contact/"
          variant="secondary"
          size="lg"
          className="mt-8 w-fit rounded-[2px]"
          onClick={onClose}
        >
          Contact Me
        </LinkButton>
      </nav>

      <div className="flex-1" />

      <p className="text-sm leading-relaxed text-grey-50">
        © {new Date().getFullYear()} {siteName} Photography. All rights reserved.
      </p>
    </div>
  );
}
