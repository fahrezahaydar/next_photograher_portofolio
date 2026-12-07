import Link from 'next/link';
import type { ServicePackage } from '@/types';
import { Icon } from '@/components/ui/Icon';

type ServicePackageRowProps = {
  servicePackage: ServicePackage;
};

export function ServicePackageRow({ servicePackage }: ServicePackageRowProps) {
  const priceLines = servicePackage.price.split('\n');

  return (
    <div className="grid gap-6 border-b border-ink-12 py-8 lg:grid-cols-[280px_1fr] lg:gap-10 lg:py-10">
      <div>
        <h3 className="text-lg font-medium text-white md:text-xl 3xl:text-[22px]">
          {servicePackage.name}
        </h3>
        <p className="mt-2 text-[40px] leading-none font-medium text-white md:text-[64px] 3xl:text-[80px]">
          {priceLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
        <Link
          href="/contact/"
          className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white md:text-base"
        >
          Book a Call
          <Icon name="arrow-up-right" className="h-4 w-4" />
        </Link>
      </div>

      <div>
        <p className="type-body text-grey-70">{servicePackage.description}</p>
        <ul className="mt-5 space-y-3">
          {servicePackage.features.map((feature) => (
            <li key={feature} className="flex items-start gap-3">
              <Icon name="sparkle" className="mt-0.5 h-4 w-4 shrink-0 text-purple-55" />
              <span className="text-sm leading-relaxed text-grey-70 md:text-base 3xl:text-[18px]">
                {feature}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
