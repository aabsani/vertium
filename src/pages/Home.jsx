import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCompass,
  faMicrochip,
  faPlane,
} from '@fortawesome/free-solid-svg-icons';
import styles from './Home.module.css';

const AVIATION_HIGHLIGHTS = ['Private Charter', 'Air Ambulance', '24/7 Dispatch'];
const TRAVEL_HIGHLIGHTS = ['Visa Facilitation', 'Flights & Accomodations', 'Hajj & Umrah'];

const TECH_HIGHLIGHTS = [
  'Maritime & Borders',
  'Restricted & Defense Zones',
  'Asset Intelligence',
];

function Home() {
  return (
    <main id="home">
      <div className={styles.container}>
        <section className={styles.hero}>
          <div className={styles.heroContent}>
            <h1 className={styles.title}>
              Health journeys can be complex. Coordination shouldn’t be.{' '}
              <em className={styles.titleEmphasis}>We are Vertium.</em>
            </h1>
            <p className={styles.subtitle}>
              From specialist international healthcare and private air charter to
              end-to-end travel and modern security solutions, Vertium brings
              every critical detail under one roof. Wherever your journey takes
              you, we coordinate it with precision, care, and discretion.
            </p>
            <div className={styles.actions}>
              <Link to="/about" className={styles.secondaryButton}>
                About Us
              </Link>
              <Link to="/services" className={styles.heroButton}>
                Explore Services
              </Link>
            </div>
          </div>

          <div className={styles.heroImageWrapper}>
            <img
              src="/images/health/doctor.jpg"
              alt="Operations Room"
              className={styles.heroImage}
            />
          </div>
        </section>
      </div>

      <section className={styles.introSection} aria-labelledby="intro-heading">
        <div className={styles.introInner}>
          <div className={styles.introContent}>
              <span className={styles.introEyebrow}>Introducing Vertium · Health</span>

            <h2 id="intro-heading" className={styles.introTitle}>
              What Vertium Does
            </h2>
            <p className={styles.introText}>
              We coordinate the journey between patients, healthcare
              institutions and trusted medical expertise, locally and
              internationally.
            </p>
            <Link to="/about" className={styles.introLink}>
              More About Vertium Health
            </Link>
          </div>

          <div className={styles.introDivider} aria-hidden="true" />

          <div className={styles.introImageWrapper}>
            <img
              src="/images/health/opsroom.jpg"
              alt="Doctor"
              className={styles.introImage}
            />
          </div>
        </div>
      </section>

      <section
        className={styles.aviationSection}
        aria-labelledby="aviation-heading"
      >
        <div className={styles.aviationInner}>
          <div className={styles.aviationMedia}>
            <img
              src="/images/aviation/jetwing.jpg"
              alt="Private jet wing above the clouds"
              className={styles.aviationImage}
            />
          
          </div>

          <div className={styles.aviationCard}>
            <div className={styles.aviationEyebrow}>
              <FontAwesomeIcon icon={faPlane} aria-hidden="true" />
              <span>Introducing Vertium · Aviation Services</span>
            </div>
            <h2 id="aviation-heading" className={styles.aviationTitle}>
              Aviation Services
            </h2>
            <p className={styles.aviationText}>
              From private jet charters to rapid-response air ambulances,
              Vertium delivers seamless, discreet global aviation—connecting
              patients, families, and executives to where they need to be
              without delay.
            </p>
            <ul className={styles.aviationHighlights}>
              {AVIATION_HIGHLIGHTS.map((highlight) => (
                <li key={highlight} className={styles.aviationHighlightItem}>
                  {highlight}
                </li>
              ))}
            </ul>
            <Link to="/services/aviation" className={styles.heroButton}>
              Explore Aviation Services
            </Link>
          </div>
        </div>
      </section>

      <section
        className={styles.travelsSection}
        aria-labelledby="travels-heading"
      >
        <div className={styles.travelsInner}>
          <div className={styles.travelsContent}>
            <div className={styles.travelsEyebrow}>
              <FontAwesomeIcon icon={faCompass} aria-hidden="true" />
              <span>Introducing Vertium · Travels</span>
            </div>
            <h2 id="travels-heading" className={styles.introTitle}>
              Travel Coordination
            </h2>
            <p className={styles.travelsTagline}>
              Effortless Global Travel—From First Stamp to Final Destination.
            </p>
            <p className={styles.travelsText}>
              Vertium takes the friction out of international travel with
             visa facilitation services, flight bookings, curated hotel
              accommodations, and airport transfers. For pilgrims, we also offer
              thoughtfully designed Hajj and Umrah packages—ensuring a peaceful,
              well-supported spiritual journey from departure to return.
            </p>
            <ul className={styles.travelsHighlights}>
              {TRAVEL_HIGHLIGHTS.map((highlight) => (
                <li key={highlight} className={styles.travelsHighlightItem}>
                  {highlight}
                </li>
              ))}
            </ul>
            <Link to="/services/travel-coordination" className={styles.introLink}>
              Explore Travel Coordination
            </Link>
          </div>

          <div className={styles.travelsImageWrapper}>
            <img
              src="/images/travels/location.jpg"
              alt="Scenic coastal travel destination"
              className={styles.travelsImage}
            />
          </div>
        </div>
      </section>

      <section className={styles.techSection} aria-labelledby="tech-heading">
        <div className={styles.techInner}>
          <div className={styles.techMedia}>
            <img
              src="/images/tech/pcb.jpg"
              alt="Close-up of circuit board engineering hardware"
              className={styles.techImage}
            />
          </div>

          <div className={styles.techContent}>
            <div className={styles.techEyebrow}>
              <FontAwesomeIcon icon={faMicrochip} aria-hidden="true" />
              <span>Introducing Vertium · Tech</span>
            </div>
            <h2 id="tech-heading" className={styles.introTitle}>
              Tech Solutions
            </h2>
            <p className={styles.travelsTagline}>
              Built for High-Stakes Environments.
            </p>
            <p className={styles.techLead}>
              Vertium Tech integrates proven hardware, intelligent software, and
              field engineering into unified command systems for Nigeria’s most
              critical domains.
            </p>

            <ul className={styles.travelsHighlights}>
              {TECH_HIGHLIGHTS.map((highlight) => (
                <li key={highlight} className={styles.travelsHighlightItem}>
                  {highlight}
                </li>
              ))}
            </ul>

            <Link to="/services/tech-solutions" className={styles.introLink}>
              Explore Tech Solutions
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
