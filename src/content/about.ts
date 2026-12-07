import type { TimelineEntry } from '@/types';
import { media } from './media';

export const aboutHero = {
  eyebrow: 'About',
  title: 'About Damien Braun',
  scrollLabel: 'Scroll Down To See My Journey',
  image: media.aboutHeroDesktop,
  mobileImage: media.aboutHeroMobile,
} as const;

export const aboutBio = {
  title: 'My Biography',
  paragraphs: [
    "Damien Braun's love affair with photography began at a young age, nurtured by the captivating landscapes and vibrant cultures surrounding her in the heart of the USA. Her passion for storytelling through imagery led her to embark on a photography journey that has spanned over 15 years.",
    "Driven by an insatiable curiosity to explore the beauty in everyday moments, Damien has honed her craft meticulously. Her background in digital media provided her with a solid foundation, but it's her keen eye for detail and an innate ability to capture raw emotions that truly set her apart.",
    "Damien's journey is more than just taking pictures; it's about capturing the essence of the human spirit, the fleeting magic of nature, and the emotions that define our lives. With each click of her camera, she weaves stories that transcend time and space.",
  ],
} as const;

export const aboutTimeline: TimelineEntry[] = [
  {
    year: '2005',
    body: 'In 2005, Damien acquired her first camera, igniting her passion for photography. She started experimenting with landscapes and candid shots, marking the beginning of her visual storytelling journey.',
  },
  {
    year: '2010',
    body: 'Damien pursued a degree in Fine Arts with a focus on photography, refining her technical skills and artistic sensibilities.',
  },
  {
    year: '2012',
    body: 'In 2012, Damien held her first solo exhibition, showcasing her unique perspective on nature and people through her lens.',
  },
  {
    year: '2015',
    body: 'Damien officially launched her photography business in 2015, offering portrait, event, and commercial photography services.',
  },
  {
    year: '2017',
    body: "Damien's work took her beyond the USA, capturing breathtaking scenes and cultures from around the world.",
  },
  {
    year: '2020',
    body: "In 2020, Damien's dedication and creativity earned her several prestigious photography awards, solidifying her position as a visionary photographer.",
  },
];

export const aboutJourney = {
  eyebrow: 'Journey',
  title: "Damien's Journey — A Timeline",
} as const;
