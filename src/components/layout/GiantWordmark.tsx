import { asset } from '@/lib/paths';

export function GiantWordmark() {
  return (
    <div aria-hidden="true" className="overflow-hidden pt-10 md:pt-14">
      <img
        src={asset('images/brand/damien-wordmark.svg')}
        alt=""
        width={1063}
        height={215}
        loading="lazy"
        decoding="async"
        className="mx-auto h-[63px] w-auto md:h-[120px] 3xl:h-[213px]"
      />
    </div>
  );
}
