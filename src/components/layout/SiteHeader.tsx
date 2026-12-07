'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef, useState } from 'react';
import { cn } from '@/lib/cn';
import { withoutBase } from '@/lib/paths';
import { mainNav } from '@/content/site';
import { asset } from '@/lib/paths';
import { Icon } from '@/components/ui/Icon';
import { LinkButton } from '@/components/ui/Button';
import { MobileNavigation } from './MobileNavigation';

export function SiteHeader() {
  const pathname = withoutBase(usePathname() ?? '/');
  const [menuState, setMenuState] = useState({ open: false, path: pathname });
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const open = menuState.open && menuState.path === pathname;

  const openMenu = () => setMenuState({ open: true, path: pathname });
  const closeMenu = () => setMenuState((state) => ({ ...state, open: false }));

  return (
    <>
      <header className="relative z-40 bg-ink-03 md:border-b md:border-ink-12">
        <div className="shell relative flex h-[108px] items-center md:h-[89px] 3xl:h-[119px]">
          <Link href="/" className="relative z-10" aria-label="Damien Braun — Home">
            <img
              src={asset('images/brand/damien-mark.svg')}
              alt="Damien Braun"
              width={135}
              height={27}
              className="h-[18px] w-auto md:h-[22px] 3xl:h-[27px]"
            />
          </Link>

          <nav
            aria-label="Primary"
            className="absolute bottom-0 left-1/2 hidden -translate-x-1/2 lg:block"
          >
            <div className="flex h-[69px] items-stretch rounded-t-[12px] border border-b-0 border-ink-12 3xl:h-[87px]">
              {mainNav.map((item, index) => {
                const active =
                  pathname === item.href.replace(/\/$/, '') ||
                  (item.href === '/' && pathname === '/');

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'type-nav flex items-center transition-colors',
                      index > 0 && 'border-l border-ink-12',
                      active
                        ? 'bg-ink-08 px-[40px] text-white 3xl:px-[50px]'
                        : 'px-[30px] text-grey-70 hover:bg-ink-06 hover:text-white 3xl:px-10',
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </nav>

          <div className="ml-auto hidden lg:block">
            <LinkButton href="/contact/" variant="secondary" size="nav" className="rounded-[10px]">
              Contact Me
            </LinkButton>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={openMenu}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className="absolute right-0 bottom-0 flex h-[68px] w-[68px] items-center justify-center rounded-tl-[20px] border-t border-l border-ink-12 text-white lg:hidden"
          >
            <Icon name="menu" className="h-6 w-6" />
          </button>
        </div>
      </header>

      <MobileNavigation
        open={open}
        onClose={closeMenu}
        pathname={pathname}
        triggerRef={menuButtonRef}
      />
    </>
  );
}
