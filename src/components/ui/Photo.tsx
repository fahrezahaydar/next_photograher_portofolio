import type { CSSProperties } from 'react';
import { asset } from '@/lib/paths';
import { cn } from '@/lib/cn';
import type { MediaImage } from '@/types';

type PhotoProps = {
  image: MediaImage;
  mobile?: MediaImage;
  sizes?: string;
  mobileSizes?: string;
  priority?: boolean;
  className?: string;
  style?: CSSProperties;
  alt?: string;
};

function buildSrcSet(image: MediaImage): string {
  return image.sources.map((source) => `${asset(source.src)} ${source.width}w`).join(', ');
}

export function Photo({
  image,
  mobile,
  sizes = '100vw',
  mobileSizes = '100vw',
  priority = false,
  className,
  style,
  alt,
}: PhotoProps) {
  const img = (
    <img
      src={asset(image.src)}
      srcSet={buildSrcSet(image)}
      sizes={sizes}
      alt={alt ?? image.alt}
      width={image.width}
      height={image.height}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      className={cn('h-auto w-full', mobile && 'photo-responsive', className)}
      style={
        mobile
          ? ({
              '--photo-aspect-desktop': `${image.width} / ${image.height}`,
              '--photo-aspect-mobile': `${mobile.width} / ${mobile.height}`,
              ...style,
            } as CSSProperties)
          : style
      }
    />
  );

  if (!mobile) return img;

  return (
    <picture>
      <source media="(max-width: 767px)" srcSet={buildSrcSet(mobile)} sizes={mobileSizes} />
      {img}
    </picture>
  );
}

type MaskedPhotoProps = PhotoProps & {
  clipPath?: string;
  maskImage?: string;
};

export function MaskedPhoto({ clipPath, maskImage, style, ...props }: MaskedPhotoProps) {
  return (
    <Photo
      {...props}
      style={{
        ...style,
        clipPath,
        WebkitMaskImage: maskImage,
        maskImage,
      }}
    />
  );
}
