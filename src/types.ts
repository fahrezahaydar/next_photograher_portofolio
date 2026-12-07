export type NavItem = {
  label: string;
  href: string;
};

export type FooterColumn = {
  title: string;
  links: NavItem[];
};

export type Stat = {
  value: string;
  label: string;
};

export type IconName =
  | 'arrow-up-right'
  | 'arrow-left'
  | 'arrow-right'
  | 'chevron-down'
  | 'plus'
  | 'check'
  | 'menu'
  | 'close'
  | 'star'
  | 'sparkle'
  | 'facebook'
  | 'twitter'
  | 'linkedin'
  | 'instagram'
  | 'mail'
  | 'phone'
  | 'location';

export type SocialIcon = Extract<IconName, 'facebook' | 'twitter' | 'linkedin' | 'instagram'>;

export type SocialLink = {
  label: string;
  href: string;
  icon: SocialIcon;
};

export type Testimonial = {
  name: string;
  location: string;
  quote: string;
  rating: number;
  socials: readonly SocialLink[];
};

export type MediaSource = {
  src: string;
  width: number;
};

export type MediaImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  sources: readonly MediaSource[];
};

export type TimelineEntry = {
  year: string;
  body: string;
};

export type PortfolioProject = {
  id: string;
  title: string;
  date: string;
  image: MediaImage;
};

export type PortfolioCategory = {
  slug: 'portraits' | 'events' | 'commercial';
  title: string;
  projects: PortfolioProject[];
};

export type ServicePackage = {
  name: string;
  price: string;
  description: string;
  features: string[];
};

export type ServiceCategory = {
  slug: 'portrait' | 'events' | 'commercial';
  title: string;
  description: string;
  image: MediaImage;
  projectsHref: string;
  highlights: string[];
  packages: ServicePackage[];
};

export type ClientLogo = {
  name: string;
  src: string;
  width: number;
  height: number;
};

export type Faq = {
  question: string;
  answer: string;
};
