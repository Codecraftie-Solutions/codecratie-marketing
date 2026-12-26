"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Smooth, weighted scrolling for the whole site. Only when motion is welcome
 * (the `motion` class set before paint); with "reduce motion" the browser's own
 * scrolling stays untouched.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (!document.documentElement.classList.contains("motion")) return;
    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.9, anchors: true });
    let frame = 0;
    const tick = (t: number) => {
      lenis.raf(t);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);
  return null;
}
