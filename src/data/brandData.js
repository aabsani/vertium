import {
  faEnvelope,
  faLocationDot,
  faPhone,
} from '@fortawesome/free-solid-svg-icons';
import {
  faFacebookF,
  faInstagram,
  faLinkedinIn,
  faTiktok,
  faXTwitter,
  faYoutube,
} from '@fortawesome/free-brands-svg-icons';

// Single source of truth for the Vertium brand logo shared across Nav, Footer, and VertiumOrbit
export const BRAND_LOGO_SRC = '/images/vertium-logo 2.png';

// Shared direct contact channels consumed by Footer and Contact
export const CONTACT_CHANNELS = [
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

// Complete dictionary of Vertium's social accounts consumed by Nav, Footer, and future pages
export const SOCIAL_CHANNELS = {
  facebook: {
    label: 'Facebook',
    href: 'https://www.facebook.com/share/1cL7uQVE99/?mibextid=wwXIfr',
    icon: faFacebookF,
  },
  instagram: {
    label: 'Instagram',
    href: 'https://www.instagram.com/vertiumofficial?bqrl=NGl6NGpsZmJrajJm&utm_source=qr',
    icon: faInstagram,
  },
  linkedin: {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/vertium-official/',
    icon: faLinkedinIn,
  },
  tiktok: {
    label: 'TikTok',
    href: 'https://www.tiktok.com/@vertiumofficial?_r=1&_t=ZS-9CM0C4Ng8t2',
    icon: faTiktok,
  },
  x: {
    label: 'X',
    href: 'https://x.com/vertiumofficial?s=11',
    icon: faXTwitter,
  },
  youtube: {
    label: 'YouTube',
    href: 'https://youtube.com/@vertiumofficial?si=zHtF29WSo1bDrKpo',
    icon: faYoutube,
  },
};
