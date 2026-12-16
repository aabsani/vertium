import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowUp } from '@fortawesome/free-solid-svg-icons';

// Shared helper that scrolls the active viewport back to the top, honoring reduced-motion preferences
function scrollPageToTop(behavior = 'auto') {
  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  window.scrollTo({
    top: 0,
    left: 0,
    behavior: prefersReducedMotion ? 'auto' : behavior,
  });
}

// Automatically resets scroll position to the top whenever the route path changes
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    scrollPageToTop('auto');
  }, [pathname]);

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
