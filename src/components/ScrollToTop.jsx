import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowUp } from '@fortawesome/free-solid-svg-icons';

// Checks whether the user prefers reduced motion before choosing smooth scrolling
function prefersReducedMotion() {
  return (
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

// Shared helper that scrolls the active viewport back to the top, honoring reduced-motion preferences
function scrollPageToTop(behavior = 'auto') {
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: prefersReducedMotion() ? 'auto' : behavior,
  });
}

// Scrolls to a matching hash target on navigation (e.g. #consultation-form), otherwise resets to top
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
          block: 'start',
        });
        return;
      }
    }

    scrollPageToTop('auto');
  }, [pathname, hash]);

  return null;
}

// Reusable back-to-top arrow button rendered in the footer
export function ScrollToTopButton({ className }) {
  return (
    <button
      type="button"
      className={className}
      aria-label="Scroll to top"
      onClick={() => scrollPageToTop('smooth')}
    >
      <FontAwesomeIcon icon={faArrowUp} aria-hidden="true" />
    </button>
  );
}

export default ScrollToTop;
