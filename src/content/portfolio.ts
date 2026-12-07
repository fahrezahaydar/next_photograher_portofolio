import type { ClientLogo, PortfolioCategory } from '@/types';
import { media } from './media';

export const portfolioHero = {
  eyebrow: 'Portfolio',
  title: 'Visual Poetry in Pixels',
  body: 'Step into a visual journey that encapsulates the essence of my lens. Each photograph in this portfolio is a narrative, a frozen moment in time, and a testament to the artistry and passion poured into every frame. Explore the diverse tapestry of stories I’ve had the privilege to capture and witness the world through my lens.',
  scrollLabel: 'Scroll Down To See The Works',
  image: media.portfolioHero,
} as const;

export const clientLogos: ClientLogo[] = [
  {
    name: 'Infinity Parker',
    src: 'images/clients/infinity-parker.svg',
    width: 251,
    height: 50,
  },
  {
    name: 'Omega Million',
    src: 'images/clients/omega-million.svg',
    width: 354,
    height: 50,
  },
  {
    name: 'WheelApp',
    src: 'images/clients/wheelapp.svg',
    width: 204,
    height: 50,
  },
  {
    name: 'High Country Club',
    src: 'images/clients/high-country-club.svg',
    width: 323,
    height: 50,
  },
  {
    name: 'EdgeKart',
    src: 'images/clients/edgekart.svg',
    width: 184,
    height: 50,
  },
];

export const portfolioCategories: PortfolioCategory[] = [
  {
    slug: 'portraits',
    title: 'Portraits Photography',
    projects: [
      {
        id: 'faces-of-resilience',
        title: 'Faces of Resilience',
        date: 'March 2022',
        image: media.portfolioPortraitsFaces,
      },
      {
        id: 'innocence-unveiled',
        title: 'Innocence Unveiled',
        date: 'January 2020',
        image: media.portfolioPortraitsInnocence,
      },
      {
        id: 'elegance-in-monochrom',
        title: 'Elegance in Monochrom',
        date: 'January 2020',
        image: media.portfolioPortraitsElegance,
      },
    ],
  },
  {
    slug: 'events',
    title: 'Events Photography',
    projects: [
      {
        id: 'a-wedding-tale',
        title: 'A Wedding Tale',
        date: 'September 2021',
        image: media.portfolioEventsWedding,
      },
      {
        id: 'corporate-excellence-summit',
        title: 'Corporate Excellence Summit',
        date: 'November 2019',
        image: media.portfolioEventsCorporate,
      },
      {
        id: 'festival-of-colors',
        title: 'Festival of Colors',
        date: 'March 2018',
        image: media.portfolioEventsFestival,
      },
    ],
  },
  {
    slug: 'commercial',
    title: 'Commercial Photography',
    projects: [
      {
        id: 'product-elegance',
        title: 'Product Elegance',
        date: 'August 2020',
        image: media.portfolioCommercialProduct,
      },
      {
        id: 'brand-storytelling',
        title: 'Brand Storytelling',
        date: 'May 2019',
        image: media.portfolioCommercialBrand,
      },
      {
        id: 'culinary-delights',
        title: 'Culinary Delights',
        date: 'February 2017',
        image: media.portfolioCommercialCulinary,
      },
    ],
  },
];

export const homePortfolioProjects = [
  {
    id: 'home-faces-of-resilience',
    title: 'Faces of Resilience',
    date: 'March 2022',
    image: media.homePortfolioFaces,
  },
  {
    id: 'home-a-wedding-tale',
    title: 'A Wedding Tale',
    date: 'January 2020',
    image: media.homePortfolioWedding,
  },
  {
    id: 'home-product-elegance',
    title: 'Product Elegance',
    date: 'January 2020',
    image: media.homePortfolioProduct,
  },
];
