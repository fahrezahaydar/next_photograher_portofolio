import type { ClientLogo } from '@/types';
import { asset } from '@/lib/paths';
import { Shell } from '@/components/ui/Shell';

type ClientLogosProps = {
  logos: readonly ClientLogo[];
};

export function ClientLogos({ logos }: ClientLogosProps) {
  return (
    <div className="border-y border-ink-12 py-8 md:py-10">
      <Shell>
        <p className="text-center text-[12px] font-medium tracking-[0.04em] text-grey-50 uppercase md:text-sm">
          Brands I have worked with
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-5 md:gap-x-12">
          {logos.map((logo) => (
            <img
              key={logo.name}
              src={asset(logo.src)}
              alt={logo.name}
              width={logo.width}
              height={logo.height}
              loading="lazy"
              decoding="async"
              className="h-5 w-auto opacity-80 md:h-7 3xl:h-9"
            />
          ))}
        </div>
      </Shell>
    </div>
  );
}
