import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

type SectionProps = {
  children: ReactNode;
  id?: string;
  className?: string;
};

export function Section({ children, id, className }: SectionProps) {
  return (
    <section id={id} className={cn('section-y', className)}>
      {children}
    </section>
  );
}
