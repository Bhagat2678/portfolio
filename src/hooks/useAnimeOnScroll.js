import { useEffect, useRef } from 'react';
import { animate, stagger } from 'animejs';

/**
 * Custom hook that triggers anime.js animations when elements scroll into view.
 * Uses IntersectionObserver to detect visibility and fires once.
 *
 * @param {Object} options
 * @param {string} options.selector - CSS selector for target elements within the container
 * @param {Object} options.animationProps - anime.js v4 animation properties (translateY, opacity, etc.)
 * @param {number} options.threshold - IntersectionObserver threshold (0-1)
 * @param {string} options.rootMargin - IntersectionObserver root margin
 * @param {boolean} options.staggered - Whether to use stagger for multiple targets
 * @param {number} options.staggerDelay - Delay between staggered elements (ms)
 * @returns {React.RefObject} ref to attach to the container element
 */
export function useAnimeOnScroll({
  selector,
  animationProps = {},
  threshold = 0.15,
  rootMargin = '0px 0px -50px 0px',
  staggered = false,
  staggerDelay = 80,
} = {}) {
  const containerRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;

            const targets = selector
              ? container.querySelectorAll(selector)
              : container;

            if (!targets || (targets.length !== undefined && targets.length === 0)) return;

            const props = { ...animationProps };

            if (staggered && targets.length > 1) {
              props.delay = stagger(staggerDelay);
            }

            animate(targets, props);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold, rootMargin }
    );

    observer.observe(container);

    return () => {
      observer.disconnect();
    };
  }, [selector, threshold, rootMargin, staggered, staggerDelay]);

  return containerRef;
}

/**
 * Utility to trigger a one-shot anime.js animation on a ref's current element.
 * Useful for imperative animations (e.g., after preloader completes).
 */
export function animateElement(targets, props) {
  return animate(targets, props);
}

/**
 * Utility to run a timeline of animations sequentially.
 */
export { animate, stagger };
