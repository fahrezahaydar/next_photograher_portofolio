import Link from 'next/link';
import type { ServiceCategory } from '@/types';
import { Icon } from '@/components/ui/Icon';
import { Photo } from '@/components/ui/Photo';
import { Section } from '@/components/ui/Section';
import { Shell } from '@/components/ui/Shell';
import { ServicePackageRow } from './ServicePackageRow';

type ServiceCategorySectionProps = {
  category: ServiceCategory;
};

export function ServiceCategorySection({ category }: ServiceCategorySectionProps) {
  return (
    <Section id={category.slug} className="border-t border-ink-12">
      <Shell>
        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-start lg:gap-12">
          <div>
            <h2 className="type-h3 text-white">{category.title}</h2>
            <p className="type-body mt-4 max-w-2xl text-grey-70">{category.description}</p>
            <Link
              href={category.projectsHref}
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white md:text-base"
            >
              View Projects
              <Icon name="arrow-up-right" className="h-4 w-4" />
            </Link>
          </div>

          <div className="aspect-[894/420] overflow-hidden rounded-image bg-ink-06">
            <Photo
              image={category.image}
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="h-full w-full object-cover"
              style={{ height: '100%' }}
            />
          </div>
        </div>

        <div className="mt-10">
          {category.packages.map((servicePackage) => (
            <ServicePackageRow key={servicePackage.name} servicePackage={servicePackage} />
          ))}
        </div>
      </Shell>
    </Section>
  );
}
