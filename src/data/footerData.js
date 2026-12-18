import {
  faEnvelope,
  faLocationDot,
  faPhone,
} from '@fortawesome/free-solid-svg-icons';
import { faXTwitter, faYoutube } from '@fortawesome/free-brands-svg-icons';
import { SOCIAL_LINKS } from './navData.js';

// Row 1: Contact details rendered across 3 columns
export const FOOTER_CONTACT_ITEMS = [
  {
    id: 'address',
    label: 'Locate Us',
    value: 'Tulip City Court, Plot 1248 Orji Uzor Kalu, Mabushi, Abuja',
    icon: faLocationDot,
  },
  {
    id: 'email',
    label: 'Email Us',
    value: '⁠info@vertiumltd.com',
    href: 'mailto:vertiuminfo@gmail.com',
    icon: faEnvelope,
  },
  {
    id: 'phone',
    label: 'Call Us',
    value: '+234 9120 0400 80',
    href: 'tel:09009393842',
    icon: faPhone,
  },
];

// Row 2: Partner logos served from /public/images/partners (rendered uncropped via object-fit: contain)
export const PARTNER_LOGOS = [
  {
    name: 'Acibadem Hospitals Group',
    src: '/images/partners/ACIBADEM_reversed.png',
  },
  {
    name: 'Alameda Healthcare Group',
    src: '/images/partners/ALAMEDA.jpeg',
  },
  {
    name: 'Andalusia Hospitals',
    src: '/images/partners/ANDALUSIA.jpeg',
    scale: 1.55,
  },
  {
    name: 'As-Salam International Hospitals',
    src: '/images/partners/ASSALAM.png',
  },
  {
    name: 'Dar Al Fouad Hospitals',
    src: '/images/partners/DARAL FOUAD.webp',
  },
  {
    name: 'Everight Diagnostics',
    src: '/images/partners/EVERIGHT.jpeg',
  },
  {
    name: 'G Hospitality by Maryapi',
    src: '/images/partners/GHOSPITALITY.jpeg',
  },
  {
    name: 'Memorial Hospitals Group',
    src: '/images/partners/MEMORIAL.png',
  },
  {
    name: 'The Superior Living',
    src: '/images/partners/THE SUPERIOR LIVING.png',
  },
  {
    name: 'MKM Travel Hub',
    src: '/images/partners/mkm.jpeg',
    scale: 1.4,
  },
];

// Row 3: Reuse shared social URLs from navData and include X and YouTube for the footer
const SOCIAL_ORDER = ['Facebook', 'Instagram', 'LinkedIn', 'TikTok'];
const sharedSocials = SOCIAL_ORDER.map((name) =>
  SOCIAL_LINKS.find((item) => item.label === name)
).filter(Boolean);

export const FOOTER_SOCIAL_LINKS = [
  ...sharedSocials,
  { label: 'X', href: 'https://x.com', icon: faXTwitter },
  { label: 'YouTube', href: 'https://youtube.com', icon: faYoutube },
];

// Row 4: Quick navigation links
export const FOOTER_QUICK_LINKS = [
  { label: 'About Us', to: '/about' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
  { label: 'Services', to: '/services' },
];
