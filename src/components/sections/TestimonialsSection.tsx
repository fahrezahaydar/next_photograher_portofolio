'use client';

import { useEffect, useId, useRef, useState } from 'react';
import type { Testimonial } from '@/types';
import { cn } from '@/lib/cn';
import { ArrowControls } from '@/components/ui/ArrowControls';
import { buttonStyles } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Section } from '@/components/ui/Section';
import { Shell } from '@/components/ui/Shell';
import { TestimonialCard } from '@/components/ui/TestimonialCard';

type TestimonialsSectionProps = {
  testimonials: readonly Testimonial[];
  id?: string;
  className?: string;
};

export function TestimonialsSection({
  testimonials,
  id = 'testimonials',
  className,
}: TestimonialsSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const updateArrows = () => {
    const track = trackRef.current;
    if (!track) return;
    setCanPrev(track.scrollLeft > 8);
    setCanNext(track.scrollLeft < track.scrollWidth - track.clientWidth - 8);
  };

  useEffect(() => {
    updateArrows();
    const handleResize = () => updateArrows();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!dialogOpen) {
      if (dialog.open) dialog.close();
      return;
    }

    if (!dialog.open) dialog.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [dialogOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => setDialogOpen(false);
    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, []);

  const scrollByCard = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(track).columnGap || '16') || 16;
    const distance = card ? card.getBoundingClientRect().width + gap : track.clientWidth;
    track.scrollBy({ left: distance * direction, behavior: 'smooth' });
  };

  const controls = (
    <ArrowControls
      label="testimonials"
      grouped
      iconClassName="h-7 w-7 3xl:h-[34px] 3xl:w-[34px]"
      onPrev={() => scrollByCard(-1)}
      onNext={() => scrollByCard(1)}
      prevDisabled={!canPrev}
      nextDisabled={!canNext}
    />
  );

  const reviewCount = (
    <div className="flex flex-col">
      <span className="text-sm text-grey-40 md:text-base 3xl:text-[18px]">Total Reviews</span>
      <span className="mt-1 text-xl leading-none font-medium text-grey-80 md:text-2xl 3xl:text-[28px]">
        {testimonials.length}
      </span>
    </div>
  );

  return (
    <Section id={id} className={cn(className)}>
      <Shell>
        <div className="flex flex-col gap-6 border-b border-ink-12 pb-8 md:pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[14px] font-semibold tracking-[0.04em] text-grey-50 uppercase md:text-[16px] 3xl:text-[20px]">
              Testimonials
            </p>
            <h2 className="type-h2 mt-3 leading-[1.36] text-white uppercase">
              What My Clients Say
            </h2>
            <div className="mt-4 hidden lg:block">{reviewCount}</div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="hidden lg:block">{controls}</div>
            <button
              type="button"
              onClick={() => setDialogOpen(true)}
              className={buttonStyles({
                variant: 'secondary',
                size: 'nav',
                className: 'rounded-[8px] 3xl:rounded-[10px]',
              })}
            >
              View All Testimonials
            </button>
          </div>
        </div>

        <div className="mt-4 lg:hidden">{reviewCount}</div>

        <div
          ref={trackRef}
          onScroll={updateArrows}
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-0 overflow-x-auto pb-2 md:gap-[20px] 3xl:gap-[30px]"
        >
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="w-full shrink-0 snap-start md:w-[calc((100%-20px)/2)] xl:w-[calc((100%-40px)/3)] 3xl:w-[calc((100%-60px)/3)]"
            >
              <TestimonialCard testimonial={testimonial} />
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-center lg:hidden">{controls}</div>
      </Shell>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClick={(event) => {
          if (event.target === dialogRef.current) setDialogOpen(false);
        }}
        onCancel={(event) => {
          event.preventDefault();
          setDialogOpen(false);
        }}
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            event.preventDefault();
            setDialogOpen(false);
          }
        }}
        className="m-auto w-[min(1100px,calc(100%-2rem))] rounded-panel border border-ink-12 bg-ink-03 p-0 text-white backdrop:bg-black/80"
      >
        <div className="max-h-[90vh] overflow-y-auto">
          <div className="flex items-start justify-between gap-4 border-b border-ink-12 p-5 md:p-6">
            <div>
              <p className="type-eyebrow text-grey-50">Testimonials</p>
              <h2 id={titleId} className="mt-2 text-2xl font-semibold text-white md:text-3xl">
                All Client Reviews
              </h2>
              <p className="mt-1 text-sm text-grey-50">{testimonials.length} reviews</p>
            </div>
            <button
              type="button"
              onClick={() => setDialogOpen(false)}
              aria-label="Close testimonials"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink-20 text-white transition-colors hover:bg-ink-15"
            >
              <Icon name="close" className="h-5 w-5" />
            </button>
          </div>

          <div className="grid gap-4 p-5 md:grid-cols-2 md:p-6 xl:grid-cols-3">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.name} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </dialog>
    </Section>
  );
}
