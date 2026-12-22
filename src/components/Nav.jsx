import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBars,
  faChevronDown,
  faXmark,
} from '@fortawesome/free-solid-svg-icons';
import { BRAND_LOGO_SRC } from '../data/brandData.js';
import { NAV_ITEMS, SOCIAL_LINKS } from '../data/navData.js';
import ConsultationLink from './ConsultationLink.jsx';
import styles from './Nav.module.css';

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

  // Stores the label of the active submenu ('Services' or null)
  // so only one submenu can expand at a time
  const [openDropdown, setOpenDropdown] = useState(null);

  // Only trigger hover open/close on desktop pointer devices so mobile touch taps aren't overridden
  const isDesktopHover = () =>
    window.matchMedia('(hover: hover) and (min-width: 769px)').matches;

  // Closes both the mobile hamburger drawer and any expanded submenu in nav, and blurs active focus
  const closeMenu = () => {
    setMenuOpen(false);
    setOpenDropdown(null);
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  };

  // Opens the tapped/clicked submenu, or collapses it if it is already open
  const toggleDropdown = (label) => {
    setOpenDropdown((prev) => (prev === label ? null : label));
  };

  // Close open drawers/submenus whenever the route path changes (e.g. browser back/forward)
  useEffect(() => {
    closeMenu();
  }, [pathname]);

  // Dismiss any open menu or dropdown when the user presses Escape
  useEffect(() => {
    if (!menuOpen && !openDropdown) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeMenu();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen, openDropdown]);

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
              src={BRAND_LOGO_SRC}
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
              const hasSubmenu = Boolean(item.children);
              const isDropdownOpen = openDropdown === item.label;

              // styles.dropdown styles the desktop popup; styles.dropdownOpen shows/expands it
              const itemClassName = [
                styles.navItem,
                hasSubmenu && styles.dropdown,
                isDropdownOpen && styles.dropdownOpen,
              ]
                .filter(Boolean)
                .join(' ');

              const dropdownHandlers = hasSubmenu
                ? {
                    onMouseEnter: () => {
                      if (isDesktopHover()) setOpenDropdown(item.label);
                    },
                    onMouseLeave: () => {
                      if (isDesktopHover()) setOpenDropdown(null);
                    },
                    onBlur: (event) => {
                      if (!event.currentTarget.contains(event.relatedTarget)) {
                        setOpenDropdown(null);
                      }
                    },
                  }
                : undefined;

              return (
                <li
                  key={item.label}
                  className={itemClassName}
                  {...dropdownHandlers}
                >
                  {/* Render compact dropdowns for items with submenus, otherwise a direct route link */}
                  {hasSubmenu ? (
                    <>
                      {item.to ? (
                        <NavLink
                          to={item.to}
                          className={({ isActive }) =>
                            isActive
                              ? `${styles.dropdownTrigger} ${styles.activeLink}`
                              : styles.dropdownTrigger
                          }
                          aria-haspopup="true"
                          aria-expanded={isDropdownOpen}
                          onClick={(event) => {
                            // On mobile touchscreens, first tap expands the submenu and second tap navigates
                            if (!isDesktopHover() && !isDropdownOpen) {
                              event.preventDefault();
                              toggleDropdown(item.label);
                              return;
                            }
                            closeMenu();
                          }}
                        >
                          {item.label}
                          <ChevronIcon />
                        </NavLink>
                      ) : (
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
                      )}
                      <div className={styles.dropdownMenu}>
                        <ul className={styles.dropdownCard}>
                          {item.children.map((subItem) => (
                            <li key={subItem.label}>
                              <NavLink
                                to={subItem.to}
                                end={subItem.end}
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

            {/* Mobile-only consultation CTA since the desktop header button is hidden below 768px */}
            <li className={styles.mobileCtaItem}>
              <ConsultationLink
                className={styles.mobileCtaButton}
                onClick={closeMenu}
                showArrow
              />
            </li>
          </ul>
        </div>

        <div className={styles.navRight}>
          <ConsultationLink className={styles.ctaButton} onClick={closeMenu} />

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
