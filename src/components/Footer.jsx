import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  FOOTER_CONTACT_ITEMS,
  FOOTER_QUICK_LINKS,
  FOOTER_SOCIAL_LINKS,
  PARTNER_LOGOS,
} from '../data/footerData.js';
import { ScrollToTopButton } from './ScrollToTop.jsx';
import styles from './Footer.module.css';

// Four-band shaded footer: partner logos, slim contact strip, brand & socials, and quick links
function Footer() {
  return (
    <footer className={styles.footer}>
      {/* Row 1: Light transition band showcasing partner logos */}
      <div className={styles.partnersRow}>
        <div className={styles.rowInner}>
          <h2 className={styles.partnersHeader}>Our Trusted Partners</h2>
          <div className={styles.partnersGrid}>
            {PARTNER_LOGOS.map(({ name, src, scale = 1 }) => (
              <div key={src} className={styles.partnerTile}>
                <img
                  src={src}
                  alt={name}
                  className={styles.partnerImage}
                  style={{ '--logo-scale': scale }}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 2: Slim 3-column contact strip */}
      <div className={styles.contactRow}>
        <div className={styles.rowInner}>
          <div className={styles.contactStrip}>
            {FOOTER_CONTACT_ITEMS.map(({ id, label, value, href, icon }) => (
              <div key={id} className={styles.contactItem}>
                <FontAwesomeIcon
                  icon={icon}
                  className={styles.contactIcon}
                  aria-hidden="true"
                />
                <div className={styles.contactMeta}>
                  <span className={styles.contactLabel}>{label}</span>
                  {href ? (
                    <a href={href} className={styles.contactLink}>
                      {value}
                    </a>
                  ) : (
                    <span className={styles.contactValue}>{value}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 3: Left-aligned Vertium logo and right-aligned social icons */}
      <div className={styles.brandRow}>
        <div className={`${styles.rowInner} ${styles.brandInner}`}>
          <Link to="/" className={styles.logoLink} aria-label="Vertium Home">
            <img
              src="/images/vertium-logo1.png"
              alt="Vertium"
              className={styles.logo}
            />
          </Link>

          <div className={styles.socialLinks} aria-label="Social media">
            {FOOTER_SOCIAL_LINKS.map(({ label, href, icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className={styles.socialLink}
              >
                <FontAwesomeIcon icon={icon} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Row 4: Quick page navigation links and copyright */}
      <div className={styles.linksRow}>
        <div className={`${styles.rowInner} ${styles.linksInner}`}>
          <nav className={styles.quickLinksNav} aria-label="Footer navigation">
            <span className={styles.quickLinksLabel}>Quick Links</span>
            <ul className={styles.quickLinks}>
              {FOOTER_QUICK_LINKS.map(({ label, to }) => (
                <li key={to}>
                  <Link to={to} className={styles.quickLink}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.linksRight}>
            <p className={styles.copyright}>
              &copy; {new Date().getFullYear()} Vertium. All rights reserved.
            </p>
            <ScrollToTopButton className={styles.scrollTopButton} />
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
