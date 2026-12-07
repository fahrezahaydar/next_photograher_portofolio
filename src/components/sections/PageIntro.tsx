import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Shell } from '@/components/ui/Shell';

type PageIntroProps = {
  eyebrow: string;
  title: string;
  body?: string;
  children?: ReactNode;
  className?: string;
};

export function PageIntro({ eyebrow, title, body, children, className }: PageIntroProps) {
  return (
    <section className={cn('pt-10 md:pt-16', className)}>
      <Shell>
        <p className="type-eyebrow text-grey-50">{eyebrow}</p>
        <h1 className="type-h2 mt-4 max-w-4xl text-balance text-white">{title}</h1>
        {body ? <p className="type-body mt-6 max-w-6xl text-grey-70">{body}</p> : null}
        {children}
      </Shell>
    </section>
  );
}
