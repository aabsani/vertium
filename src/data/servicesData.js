import {
  faCompass,
  faHeartPulse,
  faMicrochip,
  faPlane,
} from '@fortawesome/free-solid-svg-icons';

// Single source of truth for Vertium's core services, shared across Home, Services, ServiceDetail, and Nav
export const SERVICES_DATA = [
  {
    id: 'health',
    heroId: 'health',
    categoryId: 'care-mobility',
    number: '01',
    slug: 'international-health',
    shortTitle: 'International Health',
    eyebrow: 'Introducing Vertium · Health',
    icon: faHeartPulse,
    theme: 'light',
    title: 'International Health',
    navDescription: 'Medical tourism, concierge & air ambulance',
    tagline: 'Health journeys can be complex. Coordination shouldn’t be.',
    body: 'We coordinate the journey between patients, healthcare institutions and trusted medical expertise, locally and internationally.',
    overview:
      'Vertium connects patients and families directly with accredited hospitals, specialist physicians, and international treatment centres—managing clinical referrals, medical records, emergency evacuations, and dedicated on-ground concierge care through one confidential coordinator.',
    highlights: ['Medical Tourism', 'Air Ambulance', 'Medical Concierge'],
    capabilitiesHeading: 'Core Capabilities',
    capabilities: [
      'Hospital placement and specialist referral matching across accredited centres',
      'Confidential medical record translation, scheduling, and clinical liaison',
      'Dedicated patient and family medical concierge from arrival through recovery',
      'Emergency bed-to-bed coordination paired with air ambulance dispatch',
    ],
    focusHeading: 'Service Scope',
    focusItems: [
      {
        name: 'Medical Tourism',
        detail:
          'Seamless international hospital access, pre-travel clinical reviews, and structured treatment itineraries.',
      },
      {
        name: 'Air Ambulance',
        detail:
          'Rapid medical evacuation with ICU-equipped aircraft and qualified clinical flight crews.',
      },
      {
        name: 'Medical Concierge',
        detail:
          'End-to-end on-ground support covering appointments, translation, accommodation, and family updates.',
      },
    ],
    ctaLabel: 'Explore International Health',
    ctaTo: '/services/international-health',
    imageSrc: '/images/health/opsroom.jpg',
    imageAlt: 'Operations Room',
  },
  {
    id: 'aviation',
    heroId: 'aviation',
    categoryId: 'care-mobility',
    number: '02',
    slug: 'aviation',
    shortTitle: 'Aviation Services',
    eyebrow: 'Introducing Vertium · Aviation',
    icon: faPlane,
    theme: 'dark',
    title: 'Aviation Services',
    navDescription: 'Private jet charter, medevac & business Aviation',
    tagline: 'Giving wings to your journey.',
    body: 'From private jet charters to rapid-response air ambulances, Vertium delivers seamless, discreet global aviation—connecting patients, families, and executives to where they need to be without delay.',
    overview:
      'Whether arranging an urgent medevac flight or discreet executive charter, Vertium coordinates vetted aviation operators, flight permits, ground handling, and cabin readiness around the clock so every departure moves cleanly and on schedule.',
    highlights: ['Private Charter', 'Air Ambulance', 'Business Aviation'],
    capabilitiesHeading: 'Core Capabilities',
    capabilities: [
      'On-demand private jet charters tailored for executives, delegations, and families',
      'Rapid-response air ambulance mobilization with bedside-to-hospital continuity',
      'Overflight clearances, landing permits, and private terminal FBO ground handling',
      '24/7 flight operations desk providing live coordination from departure to touchdown',
    ],
    focusHeading: 'Flight Operations',
    focusItems: [
      {
        name: 'Private Charter',
        detail:
          'Discreet, schedule-flexible aircraft sourcing for regional and international routes.',
      },
      {
        name: 'Air Ambulance',
        detail:
          'Dedicated medical transfer flights coordinated directly alongside receiving hospital teams.',
      },
      {
        name: 'Business Aviation',
        detail:
          'Round-the-clock operations desk ready to clear routes, crews, and manifests without delay.',
      },
    ],
    ctaLabel: 'Explore Aviation Services',
    ctaTo: '/services/aviation',
    imageSrc: '/images/aviation/jetwing.jpg',
    imageAlt: 'Private jet wing above the clouds',
  },
  {
    id: 'travels',
    heroId: 'travel',
    categoryId: 'travel-systems',
    number: '03',
    slug: 'travel-coordination',
    shortTitle: 'Travel Coordination',
    eyebrow: 'Introducing Vertium · Travels',
    icon: faCompass,
    theme: 'light',
    title: 'Travel Coordination',
    navDescription: 'Visas, flights, hotels & Hajj/Umrah',
    tagline: 'Effortless Global Travel—From First Stamp to Final Destination.',
    body: 'Vertium takes the friction out of international travel with visa assistance services, flight bookings, curated hotel accommodations, and airport transfers. For pilgrims, we also offer thoughtfully designed Hajj and Umrah packages—ensuring a peaceful, well-supported spiritual journey from departure to return.',
    overview:
      'From documentation and embassy readiness to private transfers and hotel stays, Vertium manages every leg of international and pilgrimage travel—giving individuals, families, and groups a calm, single point of support from departure to safe return.',
    highlights: [
      'Visa Assistance',
      'Flights & Accommodations',
      'Hajj & Umrah',
    ],
    capabilitiesHeading: 'Core Capabilities',
    capabilities: [
      'Structured visa application preparation, document review, and appointment tracking',
      'Flexible commercial flight routing, ticketing, and itinerary adjustments',
      'Vetted hotel accommodations and coordinated airport-to-door transfers',
      'Dedicated Hajj and Umrah spiritual travel packages with full logistics guidance',
    ],
    focusHeading: 'Journey Support',
    focusItems: [
      {
        name: 'Visa Assistance',
        detail:
          'Step-by-step documentation guidance to minimize delays across international travel corridors.',
      },
      {
        name: 'Flights & Accommodations',
        detail:
          'Curated stays, seamless connections, and dependable local ground transfers.',
      },
      {
        name: 'Hajj & Umrah',
        detail:
          'Thoughtfully structured pilgrimage itineraries supporting comfort, compliance, and peace of mind.',
      },
    ],
    ctaLabel: 'Explore Travel Coordination',
    ctaTo: '/services/travel-coordination',
    imageSrc: '/images/travels/location.png',
    imageAlt: 'Scenic coastal travel destination',
  },
  // {
  //   id: 'tech',
  //   heroId: 'tech',
  //   categoryId: 'travel-systems',
  //   number: '04',
  //   slug: 'tech-solutions',
  //   shortTitle: 'Tech Solutions',
  //   eyebrow: 'Introducing Vertium · Tech',
  //   icon: faMicrochip,
  //   theme: 'dark',
  //   title: 'Tech Solutions',
  //   navDescription: 'Surveillance, tracking & asset intelligence',
  //   tagline: 'Built for High-Stakes Environments.',
  //   body: 'Vertium Tech integrates proven hardware, intelligent software, and field engineering into unified command systems for Nigeria’s most critical domains.',
  //   overview:
  //     'Vertium Tech designs and integrates Nigerian-engineered surveillance, telemetry, and asset-monitoring systems—combining rugged sensor hardware with unified command software to protect waterways, critical infrastructure, and high-security perimeters.',
  //   highlights: [
  //     'Maritime & Borders',
  //     'Restricted & Defense Zones',
  //     'Asset Intelligence',
  //   ],
  //   capabilitiesHeading: 'Core Capabilities',
  //   capabilities: [
  //     'Continuous wide-area monitoring tailored for coastal, waterway, and border corridors',
  //     'Early perimeter threat detection across sensitive and high-security installations',
  //     'Real-time tracking, telemetry, and maintenance visibility for vessels and fixed assets',
  //     'Unified command software integrating rugged field hardware and operational alerts',
  //   ],
  //   focusHeading: 'Operational Domains',
  //   focusItems: [
  //     {
  //       name: 'Maritime & Borders',
  //       detail:
  //         'Continuous situational awareness across waterways, coastal zones, and interstate corridors.',
  //     },
  //     {
  //       name: 'Restricted & Defense Zones',
  //       detail:
  //         'Perimeter intelligence engineered for sensitive installations requiring early threat detection.',
  //     },
  //     {
  //       name: 'Asset Intelligence',
  //       detail:
  //         'Real-time location, diagnostics, and lifecycle visibility from mobile vessels to fixed sites.',
  //     },
  //   ],
  //   ctaLabel: 'Explore Tech Solutions',
  //   ctaTo: '/services/tech-solutions',
  //   imageSrc: '/images/tech/pcb.jpg',
  //   imageAlt: 'Close-up of circuit board engineering hardware',
  // },
];

// Editorial intro band metadata rendered directly beneath ServicesHero
export const SERVICES_INTRO = {
  eyebrow: 'Vertium Ecosystem',
  headingLead: 'Four Specialized Divisions.',
  headingEmphasis: 'One Trusted Command.',
  badge: 'Registered 2024 · RC 7318082 · Global Coordination',
  summary:
    'Registered in 2024 (RC 7318082) and headquartered in Abuja with international reach, Vertium brings critical healthcare access, private aviation, end-to-end travel logistics, and security technology together under one roof. Instead of navigating hospitals, airlines, embassies, and technical vendors separately, you work with a single accountable team available 24/7 with strict discretion.',
};

// Thematic grouping organizing the four services into readable sections
export const SERVICE_CATEGORIES = [
  {
    id: 'care-mobility',
    index: 'Category 01',
    label: 'Care & Rapid Mobility',
    description:
      'Coordinated access to international clinical specialists, patient concierge care, and rapid-response private and medical aviation.',
    serviceIds: ['health', 'aviation'],
  },
  {
    id: 'travel-systems',
    index: 'Category 02',
    label: 'Global Travel & Security Systems',
    description:
      'Seamless international and pilgrimage travel coordination alongside field-engineered surveillance and asset intelligence platforms.',
    serviceIds: ['travels', 'tech'],
  },
];

// Bottom CTA banner inviting visitors to initiate a consultation or inspect Vertium's operating model
export const SERVICES_CTA = {
  eyebrow: 'Work With Vertium',
  heading: 'Need End-to-End Coordination Across Any Division?',
  text: 'Whether you require urgent international medical placement, private aviation dispatch, international travel logistics, or high-stakes monitoring technology, our desk is ready 24/7.',
  secondaryAction: {
    label: 'Find Out More',
    to: '/about',
  },
};
