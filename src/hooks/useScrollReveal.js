import { useEffect, useRef } from 'react';

/**
 * Attaches an IntersectionObserver to `[data-reveal]` descendants inside the
 * returned ref and sets `data-revealed="true"` once they enter the viewport.
 * Pass `options.resetKey` (e.g. pathname) to re-arm elements on route changes.
 */
export function useScrollReveal(options = {}) {
  const containerRef = useRef(null);
  const threshold = options.threshold ?? 0.08;
  const rootMargin = options.rootMargin ?? '0px 0px -16px 0px';
  const resetKey = options.resetKey;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const elements = container.querySelectorAll('[data-reveal]');
    if (elements.length === 0) return undefined;

    const revealAll = () => {
      elements.forEach((element) => {
        element.dataset.revealed = 'true';
      });
    };

    // Skip animation if the browser lacks IntersectionObserver or the user prefers reduced motion
    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!('IntersectionObserver' in window) || prefersReducedMotion) {
      revealAll();
      return undefined;
    }

    // Reset reveal state when resetKey changes (e.g. route navigation on persistent layout chrome)
    if (resetKey !== undefined) {
      elements.forEach((element) => {
        delete element.dataset.revealed;
      });
    }

    // Reveal each element once as it enters the viewport, then stop observing it
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.dataset.revealed = 'true';
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold, rootMargin }
    );

    elements.forEach((element) => {
      observer.observe(element);
    });

    // Disconnect observer when the component unmounts or observer options change
    return () => observer.disconnect();
  }, [threshold, rootMargin, resetKey]);

  return containerRef;
}
