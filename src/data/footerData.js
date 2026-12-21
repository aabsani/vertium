import {
  faEnvelope,
  faLocationDot,
  faPhone,
} from '@fortawesome/free-solid-svg-icons';
import { SOCIAL_CHANNELS } from './brandData.js';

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
    value: 'info@vertiumltd.com',
    href: 'mailto:info@vertiumltd.com',
    icon: faEnvelope,
  },
  {
    id: 'phone',
    label: 'Call Us',
    value: '+234 9120 0400 80',
    href: 'tel:+2349120040080',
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

// Row 3: All Vertium social channels from the shared brand dictionary
export const FOOTER_SOCIAL_LINKS = Object.values(SOCIAL_CHANNELS);

// Row 4: Quick navigation links
export const FOOTER_QUICK_LINKS = [
  { label: 'About Us', to: '/about' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
  { label: 'Services', to: '/services' },
];
