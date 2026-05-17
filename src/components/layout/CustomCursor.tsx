/**
 * src/components/layout/CustomCursor.tsx
 *
 * Renders the two-element custom cursor:
 *   - A small solid dot that snaps exactly to the mouse position
 *   - A larger ring that lags behind, expanding on interactive elements
 *
 * This is a Client Component because it reads mouse events via useCursor().
 * It is rendered once in RootLayout so it's present on every page.
 *
 * Interactivity wiring:
 *   Wrap any interactive element with the CursorContext helpers, or pass
 *   onMouseEnter/onMouseLeave from useCursor directly to specific elements.
 *   The NavBar and project cards import these handlers from a shared context.
 */

"use client";

import { useCursor } from "@/lib/hooks/useCursor";
import { useEffect } from "react";

export default function CustomCursor() {
  const { dotX, dotY, ringX, ringY, isExpanded, handleMouseEnter, handleMouseLeave } =
    useCursor();

  // Attach expand/contract listeners to all interactive elements sitewide
  useEffect(() => {
    const selectors = "a, button, [data-cursor-expand]";

    const attach = () => {
      document.querySelectorAll<HTMLElement>(selectors).forEach((el) => {
        el.addEventListener("mouseenter", handleMouseEnter);
        el.addEventListener("mouseleave", handleMouseLeave);
      });
    };

    // Run once on mount, then re-run on DOM mutations (e.g. after navigation)
    attach();
    const observer = new MutationObserver(attach);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => observer.disconnect();
  }, [handleMouseEnter, handleMouseLeave]);

  return (
    <>
      {/* Dot — snaps directly to mouse */}
      <div
        className="fixed pointer-events-none blend-multiply z-[9999] w-2 h-2 rounded-full bg-ink"
        style={{ left: dotX - 4, top: dotY - 4 }}
        aria-hidden="true"
      />

      {/* Ring — lags behind, expands on hover */}
      <div
        className={[
          "fixed pointer-events-none blend-multiply rounded-full border border-gold",
          "transition-[width,height,border-color] duration-[250ms] ease-out",
          isExpanded
            ? "w-14 h-14 border-rust"   // expanded: 56px, rust colour
            : "w-8 h-8 border-gold",    // normal:   32px, gold colour
        ].join(" ")}
        style={{
          // Centre the ring on the cursor position
          left: ringX - (isExpanded ? 28 : 16),
          top:  ringY - (isExpanded ? 28 : 16),
        }}
        aria-hidden="true"
      />
    </>
  );
}
