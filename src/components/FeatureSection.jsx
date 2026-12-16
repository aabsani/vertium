import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import styles from './FeatureSection.module.css';

// Reusable two-column showcase section shared across Health, Aviation, Travels, and Tech
function FeatureSection({
  id,
  eyebrow,
  icon,
  title,
  tagline,
  body,
  highlights = [],
  ctaLabel,
  ctaTo,
  imageSrc,
  imageAlt,
  reversed = false,
}) {
  const headingId = `${id}-heading`;

  // Odd-indexed sections alternate background tint and image placement
  const sectionClassName = reversed
    ? `${styles.section} ${styles.sectionTinted}`
    : styles.section;
  const innerClassName = reversed
    ? `${styles.inner} ${styles.innerReversed}`
    : styles.inner;

  return (
    <section id={id} className={sectionClassName} aria-labelledby={headingId}>
      <div className={innerClassName}>
        <div
          className={styles.content}
          data-reveal={reversed ? 'right' : 'left'}
        >
          <div className={styles.eyebrow}>
            {icon && <FontAwesomeIcon icon={icon} aria-hidden="true" />}
            <span>{eyebrow}</span>
          </div>

          <h2 id={headingId} className={styles.title}>
            {title}
          </h2>

          {tagline && <p className={styles.tagline}>{tagline}</p>}

          <p className={styles.body}>{body}</p>

          {highlights.length > 0 && (
            <ul className={styles.highlights}>
              {highlights.map((highlight) => (
                <li key={highlight} className={styles.highlightItem}>
                  {highlight}
                </li>
              ))}
            </ul>
          )}

          <Link to={ctaTo} className={styles.ctaLink}>
            {ctaLabel}
          </Link>
        </div>

        <div
          className={styles.media}
          data-reveal={reversed ? 'left' : 'right'}
          data-reveal-delay="1"
        >
          <img
            src={imageSrc}
            alt={imageAlt}
            className={styles.image}
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}

export default FeatureSection;
