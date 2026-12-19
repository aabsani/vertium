import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowRight,
  faBullseye,
  faEye,
} from '@fortawesome/free-solid-svg-icons';
import ConsultationLink from '../components/ConsultationLink.jsx';
import VertiumOrbit from '../components/VertiumOrbit.jsx';
import { SERVICES_DATA } from '../data/servicesData.js';
import { useScrollReveal } from '../hooks/useScrollReveal.js';
import styles from './About.module.css';

// Maps VertiumOrbit node IDs to their corresponding service route paths
const ORBIT_ROUTE_MAP = {
  health: '/services/international-health',
  aviation: '/services/aviation',
  travel: '/services/travel-coordination',
  tech: '/services/tech-solutions',
};

// Shared data driving the Mission & Vision cards
const PURPOSE_ITEMS = [
  {
    id: 'mission',
    index: '01',
    icon: faBullseye,
    label: 'Purpose',
    title: 'Our Mission',
    body: 'To be the trusted bridge that makes quality healthcare more accessible, seamless and patient-centred — connecting individuals and institutions with trusted healthcare services and expertise, as well as the destinations they need to reach; locally and internationally.',
    imageSrc: '/images/mission.jpg',
    imageAlt: 'Our mission',
  },
  {
    id: 'vision',
    index: '02',
    icon: faEye,
    label: 'Horizon',
    title: 'Our Vision',
    body: 'To become the trusted global bridge to quality healthcare and to the destinations people need to reach, making every healthcare journey more connected, accessible, seamless and human. Wherever care is needed, Vertium provides it.',
    imageSrc: '/images/vision.jpg',
    imageAlt: 'Our vision',
  },
];

function About() {
  // Observes [data-reveal] elements inside <main> and triggers scroll reveal animations
  const revealRef = useScrollReveal();

  // Tracks whichever division node the visitor selected inside VertiumOrbit
  const [selectedService, setSelectedService] = useState(null);

  return (
    <main ref={revealRef}>
      {/* Hero Section with VertiumOrbit serving as the interactive hero visual */}
      <section className={styles.heroSection} aria-labelledby="about-hero-title">
        <div className={styles.heroInner}>
          <div className={styles.heroContent} data-reveal="">
            <span className={styles.heroEyebrow}>About Vertium</span>
            <h1 id="about-hero-title" className={styles.heroTitle}>
              One Connected Ecosystem.{' '}
              <em className={styles.heroTitleEmphasis}>
                Seamless Coordination.
              </em>
            </h1>
            <p className={styles.heroSubtitle}>
              Explore how Vertium unites international healthcare, private
              aviation, global travel logistics, and tech around
              a single point of trust.
            </p>

            <div className={styles.orbitReadout} aria-live="polite">
              <div className={styles.orbitReadoutInfo}>
                <span className={styles.orbitReadoutDot} aria-hidden="true" />
                <div className={styles.orbitReadoutText}>
                  <strong>
                    {selectedService
                      ? selectedService.title
                      : 'The World of Vertium'}
                  </strong>
                  <span>
                    {selectedService
                      ? selectedService.subtitle
                      : 'Select any orbiting division to inspect or explore'}
                  </span>
                </div>
              </div>

              {selectedService && ORBIT_ROUTE_MAP[selectedService.id] && (
                <Link
                  to={ORBIT_ROUTE_MAP[selectedService.id]}
                  className={styles.orbitReadoutLink}
                >
                  <span>Explore</span>
                  <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
                </Link>
              )}
            </div>

            <div className={styles.heroActions}>
              <Link to="/services" className={styles.primaryButton}>
                Explore Services
              </Link>
              <ConsultationLink className={styles.outlineButton} />
            </div>
          </div>

          <div
            className={styles.heroOrbit}
            data-reveal="scale"
            data-reveal-delay="1"
          >
            <VertiumOrbit
              transparentBg
              onSelectService={setSelectedService}
            />
          </div>
        </div>
      </section>

      {/* Introducing Vertium / Who We Are Section */}
      <section className={styles.whoSection} aria-labelledby="who-heading">
        <div className={styles.whoInner}>
          <div data-reveal="left">
            <span className={styles.sectionEyebrow}>The World of Vertium</span>
            <h2 id="who-heading" className={styles.sectionTitle}>
              Who We Are
            </h2>
            <div className={styles.accentRule} aria-hidden="true" />
          </div>

          <div
            className={styles.whoBody}
            data-reveal="right"
            data-reveal-delay="1"
          >
            <p className={styles.whoText}>
              Registered in 2024 (RC - 7318082), Vertium is a group of companies that brings healthcare, aviation, travel, and security together
              under one roof—linking them into a single, seamless ecosystem that
              is effortless to access. From specialist international medical
              care, medical concierge, air ambulance to private jet
              charters, end-to-end travel and Hajj &amp; Umrah logistics, and
              Vertium Tech’s Nigerian-engineered surveillance and
              asset-monitoring systems for waterways, borders, and critical
              zones—every service connects uniformly through one trusted point
              of coordination.
            </p>

            <ul className={styles.pillarList}>
              {SERVICES_DATA.map(({ id, slug, icon, title }) => (
                <li key={id}>
                  <Link to={`/services/${slug}`} className={styles.pillarLink}>
                    <FontAwesomeIcon
                      icon={icon}
                      className={styles.pillarIcon}
                      aria-hidden="true"
                    />
                    <span>{title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Our Mission & Our Vision Section */}
      <section
        className={styles.purposeSection}
        aria-labelledby="purpose-heading"
      >
        <div className={styles.purposeInner}>
          <div className={styles.purposeHeader} data-reveal="">
            <span className={styles.sectionEyebrow}>What Drives Us</span>
            <h2 id="purpose-heading" className={styles.sectionTitle}>
              Our Mission &amp; Vision
            </h2>
          </div>

          <div className={styles.purposeGrid}>
            {PURPOSE_ITEMS.map((item, index) => (
              <article
                key={item.id}
                className={styles.purposeCard}
                data-reveal=""
                data-reveal-delay={index === 1 ? '1' : undefined}
              >
                <div className={styles.purposeMedia}>
                  <img
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    className={styles.purposeImage}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className={styles.purposeBody}>
                  <div className={styles.purposeEyebrow}>
                    <FontAwesomeIcon icon={item.icon} aria-hidden="true" />
                    {/* <span>
                      {item.index} · {item.label}
                    </span> */}
                  </div>
                  <h3 className={styles.purposeTitle}>{item.title}</h3>
                  <p className={styles.purposeText}>{item.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default About;
