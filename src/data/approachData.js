import {
  faAward,
  faClock,
  faHandshake,
  faRoute,
  faShieldHalved,
} from '@fortawesome/free-solid-svg-icons';

// Hero content and visual slot for the Our Approach page.
// Set `heroImage.src` (e.g. '/images/approach-hero.jpg') to display a photo in the panoramic hero frame.
export const APPROACH_HERO = {
  eyebrow: 'OUR APPROACH',
  headlineLead: 'Built on Discretion.',
  headlineEmphasis: 'Guided Every Step of the Way.',
  intro:
    'At Vertium, trust isn’t a promise—it’s how every operation is structured. Whether we are coordinating critical medical care, private aviation, international travel, or modern technological solutions, we operate with quiet precision, unwavering accountability, and total respect for your privacy.',
  heroImage: {
    src: '/images/trustedapproach.jpg',
    alt: 'Vertium private coordination and operations',
  },
};

// Five foundational trust pillars governing every Vertium engagement
export const TRUST_PILLARS = [
  {
    id: 'confidentiality',
    index: '01',
    icon: faShieldHalved,
    title: 'Strict Confidentiality & Discretion',
    body: 'Every inquiry, medical record, flight manifest, itinerary, and security specification is handled under strict privacy protocols. We protect your identity, data, and movements at every touchpoint—operating quietly behind the scenes so your affairs remain strictly yours.',
  },
  {
    id: 'step-by-step',
    index: '02',
    icon: faRoute,
    title: 'Step-by-Step Support, Start to Finish',
    body: 'You are never left to navigate complex logistics alone. From your initial consultation and documentation to departure, on-ground execution, and safe return, a dedicated Vertium coordinator stays with you through every milestone and adjustment.',
  },
  {
    id: 'accountability',
    index: '03',
    icon: faHandshake,
    title: 'One Point of Accountability',
    body: 'Instead of juggling hospitals, airlines, embassies, hotels, and technical vendors separately, you deal with one unified team. We own the coordination end-to-end so nothing falls through the cracks.',
  },
  {
    id: 'standards',
    index: '04',
    icon: faAward,
    title: 'Vetted Partners & Proven Standards',
    body: 'We work exclusively with accredited international medical centers, certified aviation operators, trusted hospitality partners, and field-proven security technologies—ensuring every recommendation meets rigorous safety and quality benchmarks.',
  },
  {
    id: 'readiness',
    index: '05',
    icon: faClock,
    title: '24/7 Readiness & Transparent Guidance',
    body: 'Urgent needs don’t follow business hours, and neither do we. Our coordination team remains accessible around the clock, pairing rapid response with clear communication on timelines, options, and costs—with no hidden surprises.',
  },
];

// Closing call-to-action copy displayed below the trust pillars
export const APPROACH_CTA = {
  eyebrow: 'Begin Quietly',
  title: 'Need discreet, end-to-end coordination?',
  body: 'Speak directly with our coordination desk for confidential guidance on medical care, aviation, travel, or technology.',
  primaryAction: {
    label: 'Request a Call',
    to: '/contact',
  },
  secondaryAction: {
    label: 'Explore Services',
    to: '/services',
  },
};
