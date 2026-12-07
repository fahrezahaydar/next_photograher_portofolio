import type { FooterColumn, NavItem, SocialLink, Stat } from '@/types';

export const siteName = 'Damien Braun';
export const brandMark = 'DAMIEN';
export const siteTitle = 'Damien Braun | Photographer';
export const siteRole = 'Photographer';
export const siteDescription =
  'Photography that captures the extraordinary in the ordinary. Portraits, events, and commercial work by Damien Braun.';
export const siteOgImage = 'images/og/og-default.jpg';

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://fahrezahaydar.github.io'
).replace(/\/+$/, '');

export const portfolioOwner = 'Fahreza Haydar';

export const contactEmail = 'hello@damienbraun.xxx';
export const contactPhone = '+1 555 000 0xxx';
export const contactPhoneHref = 'tel:+15550000xxx';
export const contactLocation = 'USA, California';

export const mainNav = [
  { label: 'Home', href: '/' },
  { label: 'About Me', href: '/about/' },
  { label: 'Portfolio', href: '/portfolio/' },
  { label: 'Services', href: '/services/' },
] as const satisfies readonly NavItem[];

export const footerColumns = [
  {
    title: 'Home',
    links: [
      { label: 'About Me', href: '/about/' },
      { label: 'My Works', href: '/portfolio/' },
      { label: 'Testimonials', href: '/#testimonials' },
    ],
  },
  {
    title: 'Clients',
    links: [
      { label: 'Klovesto', href: '/portfolio/' },
      { label: 'Nukeway', href: '/portfolio/' },
      { label: 'Cloven’s', href: '/portfolio/' },
      { label: 'MenVol', href: '/portfolio/' },
    ],
  },
  {
    title: 'Portfolio',
    links: [
      { label: 'Events', href: '/portfolio/#events' },
      { label: 'Portrait', href: '/portfolio/#portraits' },
      { label: 'Branding', href: '/portfolio/#commercial' },
      { label: 'Commercial', href: '/portfolio/#commercial' },
      { label: 'Wedding', href: '/portfolio/#events' },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'Portraits', href: '/services/#portrait' },
      { label: 'Events', href: '/services/#events' },
      { label: 'Commercial', href: '/services/#commercial' },
    ],
  },
] as const satisfies readonly FooterColumn[];

export const marqueeItems = [
  'Event Photography',
  'Commercial Photography',
  'Product Photography',
  'Wedding Photography',
  'Landscape Photography',
  'Branding Photography',
  'Portrait Photography',
] as const;

export const socialLinks = [
  { label: 'Facebook', href: 'https://www.facebook.com/', icon: 'facebook' },
  { label: 'Twitter', href: 'https://twitter.com/', icon: 'twitter' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/', icon: 'linkedin' },
] as const satisfies readonly SocialLink[];

export const aboutStats = [
  { value: '15+', label: 'Years in Business' },
  { value: '500+', label: 'Happy Clients' },
  { value: '10+', label: 'Photography Awards' },
  { value: '05+', label: 'International Shoots' },
  { value: '10,000+', label: 'Social Media Followers' },
  { value: '90%', label: 'Client Retention Rate' },
] as const satisfies readonly Stat[];

export const footerCta = {
  eyebrow: 'A more meaningful home for photography',
  lineOne: 'Let’s',
  lineTwo: 'Work Together',
  href: '/contact/',
} as const;
