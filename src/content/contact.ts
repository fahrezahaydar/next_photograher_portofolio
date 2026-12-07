import { contactEmail, contactPhone } from './site';
import { media } from './media';

export const contactHero = {
  eyebrow: 'Contact Me',
  title: 'Get in Touch with Me',
  body: 'Step into a world of timeless photography with Damien Braun. Explore our range of photography services, each crafted to tell your unique story through captivating images. Whether it’s the magic of portraits, the emotion of events, or the allure of commercial photography, we’re here to bring your vision to life.',
  scrollLabel: 'Scroll Down To Send me a Message',
  image: media.contactHeroDesktop,
  mobileImage: media.contactHeroMobile,
} as const;

export const contactInfo = {
  title: 'Contact Information',
  body: 'Feel free to reach out to us through various channels. We are available by phone, email, and social media for your convenience.',
  email: contactEmail,
  phone: contactPhone,
} as const;

export const contactForm = {
  title: 'Send Me a Message',
  body: 'Have a specific inquiry or message for us? Please use the contact form below, and we’ll get back to you promptly.',
  fields: {
    firstName: 'First Name',
    lastName: 'Last Name',
    email: 'Email',
    phone: 'Phone Number',
    message: 'Your Message',
  },
  placeholders: {
    firstName: 'FIRST NAME',
    lastName: 'LAST NAME',
    email: 'EMAIL ADDRESS',
    phone: 'PHONE NUMBER',
    message: 'MESSAGE',
  },
  submit: 'Send Message',
} as const;
