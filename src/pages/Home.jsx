import { Link } from 'react-router-dom';
import FeatureSection from '../components/FeatureSection.jsx';
import { SERVICES_DATA } from '../data/servicesData.js';
import { useScrollReveal } from '../hooks/useScrollReveal.js';
import styles from './Home.module.css';

function Home() {
  // Observes [data-reveal] elements inside <main> and triggers CSS reveal animations on scroll
  const revealRef = useScrollReveal();

  return (
    <main id="home" ref={revealRef}>
      <div className={styles.container}>
        <section className={styles.hero}>
          <div className={styles.heroContent} data-reveal="">
            <h1 className={styles.title}>
              Experience <em className={styles.titleEmphasis}>Vertium</em>.{' '}
              <br />
              Explore endless possibilities.
            </h1>
            <p className={styles.subtitle}>
              From specialist international healthcare and private air charter to
              end-to-end travel and modern security solutions, Vertium brings
              every critical detail under one roof. Wherever your journey takes
              you, we coordinate it with precision, care, and confidentiality.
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

          <div
            className={styles.heroImageWrapper}
            data-reveal="scale"
            data-reveal-delay="1"
          >
            <img
              src="/images/homehandshake.jpeg"
              alt="Doctor"
              className={styles.heroImage}
              decoding="async"
            />
          </div>
        </section>
      </div>

      {SERVICES_DATA.map((section, index) => (
        <FeatureSection
          key={section.id}
          {...section}
          reversed={index % 2 === 1}
        />
      ))}
    </main>
  );
}

export default Home;
