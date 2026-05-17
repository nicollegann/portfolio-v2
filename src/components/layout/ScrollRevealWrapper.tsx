/**
 * src/components/layout/ScrollRevealWrapper.tsx
 *
 * Client Component boundary for scroll-reveal behaviour.
 *
 * Why a wrapper?
 *   The homepage is a Server Component (better SSR/SEO), but
 *   IntersectionObserver is a browser API that requires "use client".
 *   This thin wrapper accepts children and attaches the observer,
 *   keeping the client surface minimal.
 *
 * Usage:
 *   <ScrollRevealWrapper>
 *     <section><p className="reveal">…</p></section>
 *   </ScrollRevealWrapper>
 */

"use client";

import { useScrollReveal } from "@/lib/hooks/useScrollReveal";

export default function ScrollRevealWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  // containerRef is attached to the wrapping div; the hook watches all
  // `.reveal` elements inside it and adds `is-visible` as they scroll in.
  const containerRef = useScrollReveal();

  return (
    // Cast to HTMLDivElement because useScrollReveal returns RefObject<HTMLElement>
    <div ref={containerRef as React.RefObject<HTMLDivElement>}>
      {children}
    </div>
  );
}
