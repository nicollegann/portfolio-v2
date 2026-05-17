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

          // Find the index of this element to calculate its stagger delay
          const index = targets.indexOf(entry.target as HTMLElement);
          const delay = index >= 0 ? index * staggerMs : 0;

          setTimeout(() => {
            entry.target.classList.add("is-visible");
          }, delay);

          // Once revealed, stop watching — the element stays visible
          observer.unobserve(entry.target);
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
