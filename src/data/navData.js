import { SOCIAL_CHANNELS } from './brandData.js';

// Primary navigation links and compact dropdown submenus rendered in Nav
export const NAV_ITEMS = [
  {
    label: 'About Us',
    to: '/about',
    children: [
      { label: 'Who We Are', to: '/about' },
      { label: 'Our Approach', to: '/approach' },
    ],
  },
  { label: 'Gallery', to: '/gallery' },
  {
    label: 'Services',
    to: '/services',
    children: [
      { label: 'Overview', to: '/services', end: true },
      { label: 'International Health', to: '/services/international-health' },
      { label: 'Aviation Services', to: '/services/aviation' },
      { label: 'Travel Coordination', to: '/services/travel-coordination' },
      // { label: 'Tech Solutions', to: '/services/tech-solutions' },
    ],
  },
  { label: 'Contact', to: '/contact' },
];

// External social media links displayed in the navbar
export const SOCIAL_LINKS = [
  SOCIAL_CHANNELS.facebook,
  SOCIAL_CHANNELS.linkedin,
  SOCIAL_CHANNELS.tiktok,
  SOCIAL_CHANNELS.instagram,
];
