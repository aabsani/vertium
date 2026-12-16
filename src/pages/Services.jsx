import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faCheck } from '@fortawesome/free-solid-svg-icons';
import ServicesHero from '../components/ServicesHero.jsx';
import {
  SERVICE_CATEGORIES,
  SERVICES_CTA,
  SERVICES_DATA,
  SERVICES_INTRO,
} from '../data/servicesData.js';
import { useScrollReveal } from '../hooks/useScrollReveal.js';
import styles from './Services.module.css';

function Services() {
  // Attach IntersectionObserver-backed reveal transitions across overview sections
  const pageRef = useScrollReveal();

  // Scroll smoothly to the corresponding division card when a visitor clicks a hero monolith or pill
  const handleSelectPanel = (panel) => {
    const targetService = SERVICES_DATA.find((item) => item.heroId === panel.id);
    if (!targetService) return;

    const targetElement = document.getElementById(targetService.id);
    if (!targetElement) return;

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    targetElement.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <main ref={pageRef}>
      {/* Interactive 3D Monolith Hero */}
      <ServicesHero onSelectPanel={handleSelectPanel} />

      {/* Company & Ecosystem Intro Summary */}
      <section
        className={styles.introSection}
        aria-labelledby="services-intro-heading"
      >
        <div className={styles.introGrid}>
          <div className={styles.introHeader} data-reveal="left">
            <p className={styles.eyebrow}>{SERVICES_INTRO.eyebrow}</p>
            <h2 id="services-intro-heading" className={styles.introHeading}>
              {SERVICES_INTRO.headingLead}
              <span>{SERVICES_INTRO.headingEmphasis}</span>
            </h2>
            <p className={styles.estBadge}>{SERVICES_INTRO.badge}</p>
          </div>

          <div className={styles.introBody} data-reveal="right">
            <p>{SERVICES_INTRO.summary}</p>
            <nav className={styles.pillarNav} aria-label="Jump to service">
              {SERVICES_DATA.map(({ id, number, shortTitle }) => (
                <a key={id} href={`#${id}`} className={styles.pillarNavLink}>
                  <span className={styles.pillarNavIndex}>{number}</span>
                  <span>{shortTitle}</span>
                </a>
              ))}
            </nav>
          </div>
        </div>
      </section>

      {/* Categorized Core Service Divisions */}
      <section
        className={styles.categoriesBand}
        aria-label="Vertium service categories"
      >
        <div className={styles.categoriesContainer}>
          {SERVICE_CATEGORIES.map((category) => {
            const categoryServices = category.serviceIds
              .map((serviceId) =>
                SERVICES_DATA.find((service) => service.id === serviceId)
              )
              .filter(Boolean);

            return (
              <div
                key={category.id}
                className={styles.categoryGroup}
                aria-labelledby={`${category.id}-heading`}
              >
                <div className={styles.categoryHeader} data-reveal="">
                  <div className={styles.categoryTitleGroup}>
                    <span className={styles.categoryIndex}>
                      {category.index}
                    </span>
                    <h2
                      id={`${category.id}-heading`}
                      className={styles.categoryTitle}
                    >
                      {category.label}
                    </h2>
                  </div>
                  <p className={styles.categoryDescription}>
                    {category.description}
                  </p>
                </div>

                <div className={styles.categoryStack}>
                  {categoryServices.map((service) => {
                    const isDark = service.theme === 'dark';

                    return (
                      <article
                        key={service.id}
                        id={service.id}
                        className={`${styles.serviceCard} ${
                          isDark ? styles.serviceCardDark : ''
                        }`}
                        aria-labelledby={`${service.id}-heading`}
                        data-reveal=""
                      >
                        <div className={styles.cardOverview}>
                          <div className={styles.cardMeta}>
                            <span
                              className={styles.cardIcon}
                              aria-hidden="true"
                            >
                              <FontAwesomeIcon icon={service.icon} />
                            </span>
                            <span className={styles.cardNumber}>
                              Division {service.number}
                            </span>
                          </div>

                          <h3
                            id={`${service.id}-heading`}
                            className={styles.cardTitle}
                          >
                            {service.title}
                          </h3>
                          <p className={styles.cardTagline}>
                            {service.tagline}
                          </p>
                          <p className={styles.cardDescription}>
                            {service.overview}
                          </p>

                          <Link
                            to={`/services/${service.slug}`}
                            className={styles.cardCta}
                          >
                            <span>{service.ctaLabel}</span>
                            <FontAwesomeIcon
                              icon={faArrowRight}
                              aria-hidden="true"
                            />
                          </Link>
                        </div>

                        <div className={styles.cardDetails}>
                          <div className={styles.detailBlock}>
                            <h4 className={styles.detailHeading}>
                              {service.capabilitiesHeading}
                            </h4>
                            <ul className={styles.capabilitiesGrid}>
                              {service.capabilities.map((capability) => (
                                <li
                                  key={capability}
                                  className={styles.capabilityTile}
                                >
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
                            <h4 className={styles.detailHeading}>
                              {service.focusHeading}
                            </h4>
                            <ul className={styles.focusList}>
                              {service.focusItems.map(({ name, detail }) => (
                                <li key={name} className={styles.focusRow}>
                                  <span
                                    className={styles.focusBullet}
                                    aria-hidden="true"
                                  />
                                  <div className={styles.focusInfo}>
                                    <strong className={styles.focusName}>
                                      {name}
                                    </strong>
                                    <p className={styles.focusDetail}>
                                      {detail}
                                    </p>
                                  </div>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom Conversion Banner */}
      <section
        className={styles.ctaSection}
        aria-labelledby="services-cta-heading"
      >
        <div className={styles.ctaBanner} data-reveal="">
          <div className={styles.ctaContent}>
            <p className={styles.eyebrow}>{SERVICES_CTA.eyebrow}</p>
            <h2 id="services-cta-heading" className={styles.ctaHeading}>
              {SERVICES_CTA.heading}
            </h2>
            <p className={styles.ctaText}>{SERVICES_CTA.text}</p>
          </div>

          <div className={styles.ctaActions}>
            <Link
              to={SERVICES_CTA.primaryAction.to}
              className={styles.ctaPrimary}
            >
              <span>{SERVICES_CTA.primaryAction.label}</span>
              <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
            </Link>
            <Link
              to={SERVICES_CTA.secondaryAction.to}
              className={styles.ctaSecondary}
            >
              <span>{SERVICES_CTA.secondaryAction.label}</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Services;
