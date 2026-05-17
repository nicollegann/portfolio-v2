/**
 * src/lib/hooks/useCursor.ts
 *
 * Tracks mouse position and returns coordinates for the custom cursor dot
 * and the lagging ring. Also exposes a boolean `isExpanded` that is true
 * when the cursor is hovering over an interactive element — which causes the
 * ring to grow and change colour (defined in globals.css / CustomCursor).
 *
 * The ring position is smoothly interpolated in a rAF loop so it "lags"
 * slightly behind the dot, giving the cursor its characteristic feel.
 *
 * Usage:
 *   const { dotX, dotY, ringX, ringY, isExpanded, handleMouseEnter, handleMouseLeave }
 *     = useCursor();
 */

"use client";

import { useState, useEffect, useRef, useCallback } from "react";

interface CursorState {
  dotX: number;
  dotY: number;
  ringX: number;
  ringY: number;
  isExpanded: boolean;
  handleMouseEnter: () => void;
  handleMouseLeave: () => void;
}

export function useCursor(): CursorState {
  // Exact mouse position — used for the dot
  const [dotPos, setDotPos]     = useState({ x: -100, y: -100 });
  // Smoothed position — used for the lagging ring
  const [ringPos, setRingPos]   = useState({ x: -100, y: -100 });
  const [isExpanded, setIsExpanded] = useState(false);

  // Mutable refs to avoid stale closure issues inside rAF
  const mouseRef = useRef({ x: -100, y: -100 });
  const ringRef  = useRef({ x: -100, y: -100 });
  const rafRef   = useRef<number>(0);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      // Dot snaps immediately
      setDotPos({ x: e.clientX, y: e.clientY });
    };

    document.addEventListener("mousemove", onMouseMove);

    // rAF loop — smoothly interpolates the ring toward the mouse
    const animate = () => {
      const { x: mx, y: my } = mouseRef.current;
      const { x: rx, y: ry } = ringRef.current;

      // 0.12 is the lerp factor — smaller = more lag
      const nx = rx + (mx - rx) * 0.12;
      const ny = ry + (my - ry) * 0.12;

      ringRef.current = { x: nx, y: ny };
      setRingPos({ x: nx, y: ny });

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMouseEnter = useCallback(() => setIsExpanded(true),  []);
  const handleMouseLeave = useCallback(() => setIsExpanded(false), []);

  return {
    dotX: dotPos.x,
    dotY: dotPos.y,
    ringX: ringPos.x,
    ringY: ringPos.y,
    isExpanded,
    handleMouseEnter,
    handleMouseLeave,
  };
}
