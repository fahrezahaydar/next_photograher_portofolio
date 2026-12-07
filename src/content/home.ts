import { media } from './media';

export const homeHero = {
  eyebrow: 'Stunning Photography by',
  title: 'Damien Braun',
  cta: {
    lineOne: 'Let’s',
    lineTwo: 'Work Together',
    href: '/contact/',
  },
} as const;

export const homeAbout = {
  eyebrow: 'About',
  title: 'I am Damien',
  linkLabel: 'Know More',
  linkHref: '/about/',
  intro:
    "My journey as a photographer has been a lifelong quest to capture the extraordinary in the ordinary, to freeze fleeting moments in time, and to share the world's beauty as I see it. Based in the enchanting landscapes of the USA, I find inspiration in every corner of this diverse and vibrant country. Join me as we embark on a visual odyssey, where each photograph tells a story, and every frame is a piece of my heart.",
  image: media.homeAboutDesktop,
  mobileImage: media.homeAboutMobile,
} as const;

export const homeService = {
  eyebrow: 'Services',
  title: 'My Photography Services',
  viewAllLabel: 'View All Services',
  viewAllHref: '/services/',
  name: 'Events',
  href: '/services/#events',
  description:
    "Our event photography service is dedicated to capturing the magic of your special occasions. Whether it's a wedding, corporate event, or milestone celebration, we're there to document every heartfelt moment. We blend into the background, ensuring natural and candid shots that reflect the emotions of the day.",
  highlightsTitle: 'Service Highlights',
  highlights: [
    'Coverage for weddings, parties, corporate functions, and more.',
    'Skilled photographers who know how to seize the moment.',
    'A mix of candid and posed shots for a comprehensive story.',
    'Quick turnaround for you to relive the day’s highlights.',
  ],
  image: media.homeServiceEvents,
} as const;

export const homePortfolio = {
  eyebrow: 'Portfolio',
  title: 'Explore My Photography Work.',
  viewAllLabel: 'View All Works',
  viewAllHref: '/portfolio/',
} as const;

export const homeTestimonials = {
  eyebrow: 'Testimonials',
  title: 'What My Clients Say',
  totalLabel: 'Total Reviews',
  total: '12',
  viewAllLabel: 'View All Testimonials',
  viewAllHref: '/unavailable/',
} as const;
