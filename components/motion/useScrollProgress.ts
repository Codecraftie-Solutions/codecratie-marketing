"use client";

import { useEffect, type RefObject } from "react";

/**
 * Calls `onProgress` with how far an element has travelled through the window,
 * from 0 (its top reaches `start` of the viewport) to 1 (its bottom reaches
 * `end`). Runs on animation frames while it is near the screen, and not at all
 * when motion is reduced.
 */
export function useScrollProgress(
  ref: RefObject<HTMLElement | null>,
  onProgress: (p: number) => void,
  { start = 1, end = 0 }: { start?: number; end?: number } = {}
) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !document.documentElement.classList.contains("motion")) return;
    let frame = 0;
    let visible = false;
    const measure = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const from = vh * start;
      const to = vh * end - r.height;
      const p = Math.min(1, Math.max(0, (from - r.top) / (from - to)));
      onProgress(p);
      if (visible) frame = requestAnimationFrame(measure);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        visible = Boolean(e?.isIntersecting);
        cancelAnimationFrame(frame);
        if (visible) frame = requestAnimationFrame(measure);
      },
      { rootMargin: "20% 0px 20% 0px" }
    );
    io.observe(el);
    measure();
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
    // onProgress writes to the DOM directly; it does not need to re-subscribe.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, start, end]);
}
