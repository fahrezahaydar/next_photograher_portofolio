import type { Faq } from '@/types';
import { cn } from '@/lib/cn';
import { FaqItem } from '@/components/ui/FaqItem';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Shell } from '@/components/ui/Shell';

type FaqSectionProps = {
  faqs: readonly Faq[];
  id?: string;
  className?: string;
};

export function FaqSection({ faqs, id = 'faq', className }: FaqSectionProps) {
  const left = faqs.slice(0, 4);
  const right = faqs.slice(4);

  return (
    <Section id={id} className={cn(className)}>
      <Shell>
        <SectionHeading
          eyebrow="FAQ’s"
          eyebrowClassName="text-[14px] font-semibold tracking-[0.04em] text-grey-50 md:text-[16px] 3xl:text-[20px]"
          title="Frequently Asked Questions"
          titleClassName="uppercase leading-[1.36]"
          className="border-b border-ink-12 pb-8 md:pb-10"
        />
        <div className="grid gap-x-0 gap-y-0 md:grid-cols-2">
          <div>
            {left.map((faq, index) => (
              <FaqItem key={faq.question} faq={faq} defaultOpen={index === 0} />
            ))}
          </div>
          <div className="hidden md:block">
            {right.map((faq, index) => (
              <FaqItem key={faq.question} faq={faq} defaultOpen={index === 2} />
            ))}
          </div>
        </div>
      </Shell>
    </Section>
  );
}
