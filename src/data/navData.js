import {
  faFacebookF,
  faInstagram,
  faLinkedinIn,
  faTiktok,
} from '@fortawesome/free-brands-svg-icons';
import { SERVICE_CATEGORIES, SERVICES_DATA } from './servicesData.js';

// Primary navigation links, compact dropdowns, and the Services 3-column mega-menu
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
    megaMenu: {
      overview: {
        label: 'Services Overview',
        description: 'All four divisions at a glance.',
        to: '/services',
      },
      // Column 2 (Care & Rapid Mobility) + Column 3 (Global Travel & Security Systems), stacked 2 per column
      columns: SERVICE_CATEGORIES.map(({ id, label, serviceIds }) => ({
        id,
        label,
        items: serviceIds
          .map((serviceId) =>
            SERVICES_DATA.find((service) => service.id === serviceId)
          )
          .filter(Boolean)
          .map(({ id: itemId, title, navDescription, icon, slug }) => ({
            id: itemId,
            label: title,
            description: navDescription,
            icon,
            to: `/services/${slug}`,
          })),
      })),
    },
  },
  { label: 'Contact', to: '/contact' },
];

// External social media links displayed in the navbar
export const SOCIAL_LINKS = [
  { label: 'Facebook', href: 'https://facebook.com', icon: faFacebookF },
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: faLinkedinIn },
  { label: 'TikTok', href: 'https://tiktok.com', icon: faTiktok },
  { label: 'Instagram', href: 'https://instagram.com', icon: faInstagram },
];
