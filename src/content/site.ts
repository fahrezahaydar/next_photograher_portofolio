export const siteName = 'Damien Braun';
export const siteTitle = 'Damien Braun | Photographer';
export const siteDescription =
  'Photography that captures the extraordinary in the ordinary. Portraits, events, and commercial work by Damien Braun.';

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://fahrezahaydar.github.io'
).replace(/\/+$/, '');

export const portfolioOwner = 'Fahreza Haydar';

export const contactEmail = 'hello@damienbraun.xxx';
export const contactPhone = '+1 555 000 0xxx';
export const contactPhoneHref = 'tel:+15550000xxx';
export const contactLocation = 'USA, California';

export const mainNav = [
  { label: 'Home', path: '/' },
  { label: 'About Me', path: '/about/' },
  { label: 'Portfolio', path: '/portfolio/' },
  { label: 'Services', path: '/services/' },
] as const;

export const footerNav = [...mainNav, { label: 'Contact Me', path: '/contact/' }] as const;

export const socialLinks = [
  { label: 'Facebook', href: 'https://www.facebook.com/', icon: 'facebook' },
  { label: 'Instagram', href: 'https://www.instagram.com/', icon: 'instagram' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/', icon: 'linkedin' },
] as const;
