import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import {
  APPROACH_CTA,
  APPROACH_HERO,
  TRUST_PILLARS,
} from '../data/approachData.js';
import { useScrollReveal } from '../hooks/useScrollReveal.js';
import styles from './Approach.module.css';

// Editorial layout presenting Vertium's operating philosophy and five trust pillars
function Approach() {
  // Attach scroll-reveal observation across all animated sections on the page
  const revealRef = useScrollReveal();
  const { eyebrow, headlineLead, headlineEmphasis, intro, heroImage } =
    APPROACH_HERO;

  return (
    <main ref={revealRef}>
      {/* Hero Header Band */}
      <section
        className={styles.heroSection}
        aria-labelledby="approach-hero-title"
      >
        <div className={styles.heroInner}>
          <div className={styles.heroHeader} data-reveal="">
            <span className={styles.heroEyebrow}>{eyebrow}</span>
            <h1 id="approach-hero-title" className={styles.heroTitle}>
              {headlineLead}
              <em className={styles.heroTitleEmphasis}>{headlineEmphasis}</em>
            </h1>
          </div>

          <p
            className={styles.heroIntro}
            data-reveal=""
            data-reveal-delay="1"
          >
            {intro}
          </p>
        </div>
      </section>

      {/* Panoramic Hero Image Frame */}
      <section
        className={styles.heroMediaSection}
        aria-label="Our Approach visual"
      >
        <div className={styles.heroMediaFrame} data-reveal="scale">
          {heroImage.src ? (
            <img
              src={heroImage.src}
              alt={heroImage.alt}
              className={styles.heroImage}
              decoding="async"
            />
          ) : (
            <div className={styles.heroPlaceholder}>
              <img
                src="/images/vertium-logo-mark.png"
                alt=""
                aria-hidden="true"
                className={styles.heroPlaceholderMark}
              />
              <span className={styles.heroPlaceholderLabel}>Hero Image</span>
            </div>
          )}
        </div>
      </section>

      {/* Five Trust Pillars Editorial Ledger */}
      <section
        className={styles.pillarsSection}
        aria-labelledby="pillars-heading"
      >
        <div className={styles.pillarsInner}>
          <div className={styles.pillarsHeader} data-reveal="">
            <span className={styles.sectionEyebrow}>Vertium's Five Trust Pillars</span>
            <h2 id="pillars-heading" className={styles.sectionTitle}>
              How Every Operation Is Guided
            </h2>
            <div className={styles.accentRule} aria-hidden="true" />
          </div>

          <ol className={styles.pillarList}>
            {TRUST_PILLARS.map(({ id, index, icon, title, body }) => (
              <li key={id} className={styles.pillarRow} data-reveal="">
                <div className={styles.pillarMeta}>
                  <span className={styles.pillarIndex}>{index}</span>
                  <span className={styles.pillarIconWrap} aria-hidden="true">
                    <FontAwesomeIcon icon={icon} />
                  </span>
                </div>
                <h3 className={styles.pillarTitle}>{title}</h3>
                <p className={styles.pillarBody}>{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Quiet Closing Call-to-Action Strip */}
      <section
        className={styles.ctaSection}
        aria-labelledby="approach-cta-heading"
      >
        <div className={styles.ctaInner} data-reveal="">
          <div className={styles.ctaCopy}>
            <span className={styles.sectionEyebrow}>
              {APPROACH_CTA.eyebrow}
            </span>
            <h2 id="approach-cta-heading" className={styles.ctaTitle}>
              {APPROACH_CTA.title}
            </h2>
            <p className={styles.ctaText}>{APPROACH_CTA.body}</p>
          </div>

          <div className={styles.ctaActions}>
            <Link
              to={APPROACH_CTA.primaryAction.to}
              className={styles.primaryButton}
            >
              <span>{APPROACH_CTA.primaryAction.label}</span>
              <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
            </Link>
            <Link
              to={APPROACH_CTA.secondaryAction.to}
              className={styles.secondaryButton}
            >
              {APPROACH_CTA.secondaryAction.label}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Approach;
