'use client';

import { useId, useState } from 'react';
import { cn } from '@/lib/cn';
import type { Faq } from '@/types';
import { Icon } from './Icon';

type FaqItemProps = {
  faq: Faq;
  defaultOpen?: boolean;
  className?: string;
};

export function FaqItem({ faq, defaultOpen = false, className }: FaqItemProps) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  const buttonId = `${id}-button`;
  const panelId = `${id}-panel`;

  return (
    <div
      className={cn(
        'border-b border-ink-12 px-6 py-5 md:px-10 md:py-6 3xl:px-[50px] 3xl:py-[30px]',
        className,
      )}
    >
      <button
        type="button"
        id={buttonId}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="flex w-full cursor-pointer list-none items-start justify-between gap-6 text-left"
      >
        <span className="text-base font-semibold text-grey-70 uppercase md:text-lg 3xl:text-xl">
          {faq.question}
        </span>
        <span
          className={cn(
            'mt-0.5 flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full border border-ink-12 transition-colors md:h-10 md:w-10 3xl:h-[52px] 3xl:w-[52px]',
            open ? 'text-white' : 'text-grey-80',
          )}
        >
          <Icon
            name="chevron-down"
            className={cn(
              'h-[18px] w-[18px] transition-transform duration-200 md:h-5 md:w-5 3xl:h-6 3xl:w-6',
              open && 'rotate-180',
            )}
          />
        </span>
      </button>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        aria-hidden={!open}
        className={cn(
          'grid transition-[grid-template-rows] duration-200 ease-out',
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
        )}
      >
        <div className="overflow-hidden">
          <p className="type-body mt-4 max-w-2xl text-grey-50 md:mt-5 3xl:mt-[30px]">
            {faq.answer}
          </p>
        </div>
      </div>
    </div>
  );
}
