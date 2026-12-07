import type { MediaImage } from '@/types';
import { cn } from '@/lib/cn';
import { Photo } from '@/components/ui/Photo';
import { ScrollCue } from '@/components/ui/ScrollCue';

type HeroMediaProps = {
  image: MediaImage;
  mobileImage?: MediaImage;
  scrollLabel: string;
  scrollHref: string;
  className?: string;
  priority?: boolean;
};

export function HeroMedia({
  image,
  mobileImage,
  scrollLabel,
  scrollHref,
  className,
  priority = true,
}: HeroMediaProps) {
  return (
    <div className={cn('relative mt-8 overflow-hidden', className)}>
      <Photo image={image} mobile={mobileImage} priority={priority} sizes="100vw" />
      <ScrollCue label={scrollLabel} href={scrollHref} />
    </div>
  );
}
