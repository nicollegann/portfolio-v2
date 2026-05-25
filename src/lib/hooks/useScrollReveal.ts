/**
 * src/lib/hooks/useScrollReveal.ts
 *
 * Custom hook that attaches an IntersectionObserver to a container ref and
 * adds the `is-visible` class to every `.reveal` element inside it once it
 * enters the viewport. The `is-visible` class triggers the CSS transition
 * defined in globals.css.
 *
 * Usage:
 *   const ref = useScrollReveal();
 *   return <section ref={ref}><p className="reveal">Hello</p></section>;
 *
 * The staggered delay (i * 80ms) means items animate in sequence rather than
 * all at once, giving a more natural reading flow.
 */

"use client";

import { useEffect, useRef } from "react";

/**
 * @param threshold - Fraction of element visible before triggering (0–1)
 * @param staggerMs - Milliseconds between each item's animation start
 */
export function useScrollReveal(threshold = 0.1, staggerMs = 80) {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Collect all `.reveal` elements inside this container
    const targets = Array.from(container.querySelectorAll<HTMLElement>(".reveal"));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const target = entry.target as HTMLElement;

          // A section can opt out of the global stagger by providing
          // `data-reveal-delay="0"` or a custom delay in milliseconds.
          const revealDelay = target.dataset.revealDelay;
          const delay = revealDelay
            ? Math.max(0, parseInt(revealDelay, 10))
            : Math.max(0, targets.indexOf(target) * staggerMs);

          setTimeout(() => {
            target.classList.add("is-visible");
          }, delay);

          // Once revealed, stop watching — the element stays visible
          observer.unobserve(target);
        });
      },
      { threshold }
    );

    targets.forEach((el) => observer.observe(el));

    // Clean up the observer when the component unmounts
    return () => observer.disconnect();
  }, [threshold, staggerMs]);

  return containerRef;
}
