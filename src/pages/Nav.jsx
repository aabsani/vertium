import styles from './Nav.module.css';

function ChevronIcon() {
  return (
    <svg
      className={styles.chevron}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

function Nav() {
  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label="Main navigation">
        <a href="#home" className={styles.logoLink} aria-label="Vertium Home">
          <img
            src="/images/vertium-logo-mark.png"
            alt="Vertium"
            className={styles.logo}
          />
        </a>

        <ul className={styles.navList}>
          <li className={`${styles.navItem} ${styles.dropdown}`}>
            <button
              type="button"
              className={styles.dropdownTrigger}
              aria-haspopup="true"
            >
              About Us
              <ChevronIcon />
            </button>
            <div className={styles.dropdownMenu}>
              <ul className={styles.dropdownCard}>
                <li>
                  <a href="#who-we-are" className={styles.dropdownLink}>
                    Who We Are
                  </a>
                </li>
                <li>
                  <a href="#our-approach" className={styles.dropdownLink}>
                    Our Approach
                  </a>
                </li>
              </ul>
            </div>
          </li>

          <li className={styles.navItem}>
            <a href="#gallery" className={styles.navLink}>
              Gallery
            </a>
          </li>

          <li className={`${styles.navItem} ${styles.dropdown}`}>
            <button
              type="button"
              className={styles.dropdownTrigger}
              aria-haspopup="true"
            >
              Services
              <ChevronIcon />
            </button>
            <div className={`${styles.dropdownMenu} ${styles.dropdownMenuRight}`}>
              <ul className={styles.dropdownCard}>
                <li>
                  <a href="#international-health" className={styles.dropdownLink}>
                    International Health
                  </a>
                </li>
                <li>
                  <a href="#tech-solutions" className={styles.dropdownLink}>
                    Tech Solutions
                  </a>
                </li>
                <li>
                  <a href="#aviation" className={styles.dropdownLink}>
                    Aviation
                  </a>
                </li>
                <li>
                  <a href="#travel-coordination" className={styles.dropdownLink}>
                    Travel Coordination
                  </a>
                </li>
              </ul>
            </div>
          </li>
            <li className={styles.navItem}>
            <a href="#contact" className={styles.navLink}>
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Nav;
