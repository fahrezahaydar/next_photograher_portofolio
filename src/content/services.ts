import type { ServiceCategory } from '@/types';
import { media } from './media';

export const servicesHero = {
  eyebrow: 'Services',
  title: 'Diverse Photography Offerings',
  body: 'Unlock the full spectrum of professional photography services tailored to your vision. From timeless portraits to captivating event coverage, I bring a unique blend of creativity and technical expertise to each project.',
  scrollLabel: 'Scroll Down To See All Services',
  image: media.servicesHero,
} as const;

export const serviceCategories: ServiceCategory[] = [
  {
    slug: 'portrait',
    title: 'Portrait Photography',
    description:
      'Our portrait photography service is all about showcasing your unique personality. Whether you need a professional headshot, a family portrait, or a personal photoshoot, we create images that reflect your true self. We work closely with you to bring out your best angles and expressions, ensuring every portrait tells your story.',
    image: media.servicesPortrait,
    projectsHref: '/portfolio/#portraits',
    highlights: [
      'Professional headshots, family portraits, and personal sessions.',
      'Collaborative direction to find your best angles and expressions.',
      '20–30 professionally edited images per session.',
      'Fast turnaround for portraits and family sessions.',
    ],
    packages: [
      {
        name: 'Individual Session',
        price: '$250',
        description: 'Ideal for capturing your unique personality and style.',
        features: [
          'Includes a 2-hour photoshoot and 20 professionally edited images.',
          'Additional images can be purchased at $10 each.',
        ],
      },
      {
        name: 'Family Session',
        price: '$400',
        description: 'Perfect for creating lasting memories with your loved ones.',
        features: [
          'Includes a 3-hour photoshoot and 30 professionally edited images.',
          'Additional images can be purchased at $10 each.',
        ],
      },
      {
        name: 'Couple Session',
        price: '$300',
        description: 'Celebrate your love story with an intimate photoshoot.',
        features: [
          'Includes a 2.5-hour photoshoot and 25 professionally edited images.',
          'Additional images can be purchased at $10 each.',
        ],
      },
    ],
  },
  {
    slug: 'events',
    title: 'Events Photography',
    description:
      "Our event photography service is dedicated to capturing the magic of your special occasions. Whether it's a wedding, corporate event, or milestone celebration, we're there to document every heartfelt moment. We blend into the background, ensuring natural and candid shots that reflect the emotions of the day.",
    image: media.servicesEvents,
    projectsHref: '/portfolio/#events',
    highlights: [
      'Coverage for weddings, parties, corporate functions, and more.',
      'Skilled photographers who know how to seize the moment.',
      'A mix of candid and posed shots for a comprehensive story.',
      'Quick turnaround for you to relive the day’s highlights.',
    ],
    packages: [
      {
        name: 'Wedding Photography',
        price: '$1,500',
        description: 'Capture the magic of your special day.',
        features: [
          'Includes full-day coverage, a second photographer, and 300+ professionally edited images.',
          'Customizable packages are available to suit your specific wedding needs.',
        ],
      },
      {
        name: 'Party Coverage',
        price: '$800',
        description: 'Preserve the fun and excitement of your event.',
        features: [
          'Includes up to 4 hours of coverage and 150+ professionally edited images.',
          'Additional hours can be added at $150 per hour.',
        ],
      },
      {
        name: 'Corporate Events',
        price: 'Custom\nPricing',
        description: 'Tailored solutions for corporate gatherings, conferences, and seminars.',
        features: ["Contact us for a personalized quote based on your event's requirements."],
      },
    ],
  },
  {
    slug: 'commercial',
    title: 'Commercial Photography',
    description:
      'In the world of business, a compelling image can make all the difference. Our commercial photography service is designed to enhance your brand’s visual identity. We create striking images for your products, services, and marketing campaigns that leave a lasting impact on your audience.',
    image: media.servicesCommercial,
    projectsHref: '/portfolio/#commercial',
    highlights: [
      'Product, real estate, and brand photography.',
      'Studio and on-location setups for campaigns.',
      'High-resolution files for print and digital use.',
      'Flexible packages for ongoing brand needs.',
    ],
    packages: [
      {
        name: 'Product Photography',
        price: '$500',
        description: 'Showcase your products in the best light.',
        features: [
          'Includes a half-day photoshoot, 20 professionally edited product images, and high-resolution files.',
          'Additional images can be purchased at $20 each.',
        ],
      },
      {
        name: 'Real Estate Photography',
        price: '$700',
        description: 'Highlight the beauty of your properties.',
        features: [
          'Includes interior and exterior shots, a 2-hour photoshoot, and 25 professionally edited images.',
          'Additional images can be purchased at $20 each.',
        ],
      },
      {
        name: 'Brand Photography',
        price: 'Custom\nPricing',
        description: 'Craft a visual narrative that aligns with your brand identity.',
        features: [
          'Contact us to discuss your brand photography needs and receive a personalized quote.',
        ],
      },
    ],
  },
];
