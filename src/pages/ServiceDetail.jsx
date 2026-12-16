import { Link, Navigate, useParams } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowLeft,
  faArrowRight,
  faCheck,
} from '@fortawesome/free-solid-svg-icons';
import { SERVICES_DATA } from '../data/servicesData.js';
import { useScrollReveal } from '../hooks/useScrollReveal.js';
import styles from './Services.module.css';

// Shared slug-driven detail view for individual Vertium service routes (/services/:serviceSlug)
function ServiceDetail() {
  const { serviceSlug } = useParams();
  const revealRef = useScrollReveal({ resetKey: serviceSlug });

  const service = SERVICES_DATA.find((item) => item.slug === serviceSlug);
  if (!service) {
    return <Navigate to="/services" replace />;
  }

  return (
    <main ref={revealRef}>
      <section className={styles.categoriesBand}>
        <div className={styles.categoriesContainer}>
          <div data-reveal="">
            <Link to="/services" className={styles.pillarNavLink}>
              <FontAwesomeIcon icon={faArrowLeft} aria-hidden="true" />
              <span>All Services</span>
            </Link>
          </div>

          <article
            className={`${styles.serviceCard} ${styles.serviceCardDark}`}
            aria-labelledby="service-detail-heading"
            data-reveal=""
          >
            <div className={styles.cardOverview}>
              <div className={styles.cardMeta}>
                <span className={styles.cardIcon} aria-hidden="true">
                  <FontAwesomeIcon icon={service.icon} />
                </span>
                <span className={styles.cardNumber}>
                  Division {service.number}
                </span>
              </div>

              <h1 id="service-detail-heading" className={styles.cardTitle}>
                {service.title}
              </h1>
              <p className={styles.cardTagline}>{service.tagline}</p>
              <p className={styles.cardDescription}>{service.overview}</p>

              <Link to="/contact" className={styles.cardCta}>
                <span>Request a Consultation</span>
                <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
              </Link>
            </div>

            <div className={styles.cardDetails}>
              <div className={styles.detailBlock}>
                <h2 className={styles.detailHeading}>
                  {service.capabilitiesHeading}
                </h2>
                <ul className={styles.capabilitiesGrid}>
                  {service.capabilities.map((capability) => (
                    <li key={capability} className={styles.capabilityTile}>
                      <FontAwesomeIcon
                        icon={faCheck}
                        className={styles.checkIcon}
                        aria-hidden="true"
                      />
                      <span>{capability}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.detailBlock}>
                <h2 className={styles.detailHeading}>{service.focusHeading}</h2>
                <ul className={styles.focusList}>
                  {service.focusItems.map(({ name, detail }) => (
                    <li key={name} className={styles.focusRow}>
                      <span className={styles.focusBullet} aria-hidden="true" />
                      <div className={styles.focusInfo}>
                        <strong className={styles.focusName}>{name}</strong>
                        <p className={styles.focusDetail}>{detail}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}

export default ServiceDetail;
