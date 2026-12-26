"use client";

import { useEffect, useRef, type RefObject } from "react";

/** The sticky header's height; pinned scenes hold the screen just below it. */
const HEAD = 72;

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/**
 * Drives a scroll scene. Writes its progress (0 to 1) to `--p` on the element,
 * so most of the motion is plain CSS, and passes it to `onProgress` for
 * anything CSS cannot do (counting, ticking rows off).
 *
 * "pin": the element is tall and its first child sticks; 0 when it reaches the
 * header, 1 when it lets go. "pass": 0 as its top enters the window, 1 as its
 * bottom leaves it. "enter": 0 as its top enters the window, 1 once all of it
 * is on screen (for things at the foot of the page, which never scroll away).
 *
 * Runs on animation frames only while the scene is near the screen, and not at
 * all when motion is reduced: the CSS then shows every scene complete.
 */
export function useScene(
  ref: RefObject<HTMLElement | null>,
  onProgress?: (p: number) => void,
  mode: "pin" | "pass" | "enter" = "pin"
) {
  const cb = useRef(onProgress);
  cb.current = onProgress;

  useEffect(() => {
    const el = ref.current;
    if (!el || !document.documentElement.classList.contains("motion")) return;
    let frame = 0;
    let visible = false;
    let last = -1;
    const measure = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p =
        mode === "pin"
          ? clamp((HEAD - r.top) / Math.max(1, r.height - (vh - HEAD)))
          : mode === "enter"
            ? clamp((vh - r.top) / Math.max(1, r.height))
            : clamp((vh - r.top) / (vh + r.height));
      if (Math.abs(p - last) > 0.0004) {
        el.style.setProperty("--p", p.toFixed(4));
        cb.current?.(p);
        last = p;
      }
      if (visible) frame = requestAnimationFrame(measure);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        visible = Boolean(e?.isIntersecting);
        cancelAnimationFrame(frame);
        if (visible) frame = requestAnimationFrame(measure);
      },
      { rootMargin: "15% 0px 15% 0px" }
    );
    io.observe(el);
    el.classList.add("scn-live");
    measure();
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      el.classList.remove("scn-live");
    };
  }, [ref, mode]);
}
