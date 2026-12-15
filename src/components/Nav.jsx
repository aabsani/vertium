import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBars,
  faChevronDown,
  faXmark,
} from '@fortawesome/free-solid-svg-icons';
import {
  faFacebookF,
  faInstagram,
  faLinkedinIn,
  faTiktok,
} from '@fortawesome/free-brands-svg-icons';
import styles from './Nav.module.css';

const NAV_ITEMS = [
  {
    label: 'About Us',
    children: [
      { label: 'Who We Are', to: '/about' },
      { label: 'Our Approach', to: '/approach' },
    ],
  },
  { label: 'Gallery', to: '/gallery' },
  {
    label: 'Services',
    children: [
      { label: 'International Health', to: '/services/international-health' },
      { label: 'Aviation Services', to: '/services/aviation' },
      { label: 'Travel Coordination', to: '/services/travel-coordination' },
      { label: 'Tech Solutions', to: '/services/tech-solutions' },
    ],
  },
  { label: 'Contact', to: '/contact' },
];

const SOCIAL_LINKS = [
  { label: 'Facebook', href: 'https://facebook.com', icon: faFacebookF },
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: faLinkedinIn },
  { label: 'TikTok', href: 'https://tiktok.com', icon: faTiktok },
  { label: 'Instagram', href: 'https://instagram.com', icon: faInstagram },
];

function ChevronIcon() {
  return (
    <FontAwesomeIcon
      icon={faChevronDown}
      className={styles.chevron}
      aria-hidden="true"
    />
  );
}

function Nav() {
  const { pathname } = useLocation();

  // Controls whether the mobile hamburger menu drawer is open
  const [menuOpen, setMenuOpen] = useState(false);

  // Stores the label of the active mobile submenu ('About Us', 'Services', or null)
  // so only one submenu can expand at a time
  const [openDropdown, setOpenDropdown] = useState(null);

  // Closes both the mobile hamburger drawer and any expanded submenu
  const closeMenu = () => {
    setMenuOpen(false);
    setOpenDropdown(null);
  };

  // Opens the tapped submenu, or collapses it if it is already open
  const toggleDropdown = (label) => {
    setOpenDropdown((prev) => (prev === label ? null : label));
  };

  // Close open mobile drawers/submenus whenever the route path changes (e.g. browser back/forward)
  useEffect(() => {
    closeMenu();
  }, [pathname]);

  // Dismiss the mobile menu when the user presses Escape, and clean up the listener on close/unmount
  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeMenu();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label="Main navigation">
        <div className={styles.navLeft}>
          <Link
            to="/"
            className={styles.logoLink}
            aria-label="Vertium Home"
            onClick={closeMenu}
          >
            <img
              src="/images/vertium-logo1.png"
              alt="Vertium"
              className={styles.logo}
            />
          </Link>

          <ul
            id="primary-navigation"
            className={`${styles.navList} ${
              menuOpen ? styles.navListOpen : ''
            }`}
          >
            {NAV_ITEMS.map((item) => {
              const isDropdownOpen = openDropdown === item.label;

              // styles.dropdown enables desktop hover/focus menus;
              // styles.dropdownOpen expands this submenu on mobile tap
              const itemClassName = [
                styles.navItem,
                item.children && styles.dropdown,
                isDropdownOpen && styles.dropdownOpen,
              ]
                .filter(Boolean)
                .join(' ');

              return (
                <li key={item.label} className={itemClassName}>
                  {/* Render dropdown triggers for items with submenus, otherwise a direct route link */}
                  {item.children ? (
                    <>
                      <button
                        type="button"
                        className={styles.dropdownTrigger}
                        aria-haspopup="true"
                        aria-expanded={isDropdownOpen}
                        onClick={() => toggleDropdown(item.label)}
                      >
                        {item.label}
                        <ChevronIcon />
                      </button>
                      <div className={styles.dropdownMenu}>
                        <ul className={styles.dropdownCard}>
                          {item.children.map((subItem) => (
                            <li key={subItem.label}>
                              <NavLink
                                to={subItem.to}
                                className={({ isActive }) =>
                                  isActive
                                    ? `${styles.dropdownLink} ${styles.activeDropdownLink}`
                                    : styles.dropdownLink
                                }
                                onClick={closeMenu}
                              >
                                {subItem.label}
                              </NavLink>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </>
                  ) : (
                    <NavLink
                      to={item.to}
                      className={({ isActive }) =>
                        isActive
                          ? `${styles.navLink} ${styles.activeLink}`
                          : styles.navLink
                      }
                      onClick={closeMenu}
                    >
                      {item.label}
                    </NavLink>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <div className={styles.navRight}>
          <Link to="/contact" className={styles.ctaButton} onClick={closeMenu}>
            Request a Call
          </Link>

          <span className={styles.divider} aria-hidden="true" />

          <div className={styles.socialLinks} aria-label="Social media">
            {SOCIAL_LINKS.map(({ label, href, icon }) => (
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

          <button
            type="button"
            className={styles.menuToggle}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            aria-label={
              menuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <FontAwesomeIcon
              icon={menuOpen ? faXmark : faBars}
              aria-hidden="true"
            />
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Nav;
