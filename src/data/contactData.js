import {
  faClock,
  faGlobe,
  faShieldHalved,
} from '@fortawesome/free-solid-svg-icons';
import { SERVICES_DATA } from './servicesData.js';

// Hero content for the unified Contact & Consultation page
export const CONTACT_HERO = {
  eyebrow: 'Private Coordination Desk',
  headlineLead: 'Start a Confidential',
  headlineEmphasis: 'Consultation.',
  intro:
    'Whether you require international healthcare coordination, private aviation dispatch, global travel logistics, or a general inquiry, a dedicated Vertium advisor will respond with speed and discretion.',
};

// Tailored prompt examples shown inside the message field for each division
const SERVICE_PLACEHOLDERS = {
  'international-health':
    'Share the preferred destination or specialty, timeline, and whether medical record review or evacuation support is needed...',
  aviation:
    'Include your departure and arrival cities, approximate dates, passenger count, and whether this is private charter or medevac...',
  'travel-coordination':
    'Let us know your travel corridor, group size, visa/accommodation needs, or whether you are inquiring about Hajj/Umrah...',
  'tech-solutions':
    'Describe your operational environment, monitoring scope, site locations, or integration timeline...',
  general:
    'Share an overview of how our coordination desk can assist you...',
};

// Division selector options derived DRYly from SERVICES_DATA plus a general inquiry option
export const CONSULTATION_SERVICE_OPTIONS = [
  ...SERVICES_DATA.map(({ slug, shortTitle, title, navDescription }) => ({
    value: slug,
    label: shortTitle || title,
    hint: navDescription,
    placeholder: SERVICE_PLACEHOLDERS[slug] || SERVICE_PLACEHOLDERS.general,
  })),
  {
    value: 'general',
    label: 'General Inquiry',
    hint: 'Partnerships, corporate inquiries, or multi-division needs',
    placeholder: SERVICE_PLACEHOLDERS.general,
  },
];

// Response priority options guiding triage at the Vertium operations desk
export const URGENCY_OPTIONS = [
  { value: 'standard', label: 'Standard — Response within 24 hours' },
  { value: 'priority', label: 'Priority — Upcoming within 48–72 hours' },
  { value: 'urgent', label: 'Urgent — Immediate operations desk attention' },
];

// Office hours summary displayed alongside direct contact channels
export const CONTACT_OFFICE_HOURS = {
  label: 'Desk Availability',
  primary: 'Mon – Fri · 8:00 AM – 6:00 PM WAT',
};

// Privacy notice advising clients not to submit sensitive identifiers in initial web inquiries
export const SENSITIVE_DATA_NOTICE =
  'For your protection, please do not include passport numbers, payment details, or sensitive clinical/diagnostic records in this initial form. Our advisor will provide a secure channel once we connect.';

// Concise trust commitments reinforcing confidentiality and responsiveness
export const CONTACT_ASSURANCES = [
  {
    id: 'confidentiality',
    icon: faShieldHalved,
    title: 'Strict Confidentiality',
    detail:
      'Every clinical, aviation, and executive request is handled discreetly by a single accountable coordinator.',
  },
  // {
  //   id: 'readiness',
  //   icon: faClock,
  //   title: '24/7 Rapid Triage',
  //   detail:
  //     'Time-sensitive medical transfers and urgent flight clearances are escalated immediately to our operations desk.',
  // },
  {
    id: 'reach',
    icon: faGlobe,
    title: 'Abuja HQ, Global Network',
    detail:
      'Headquartered in Abuja with vetted hospital, aviation, and hospitality partners across key international hubs.',
  },
];
