"use client";

import { useEffect, useRef } from "react";

/**
 * Lets the hero stickers drift with the pointer and float up at different
 * speeds as the page scrolls, by setting --mx, --my and --sy on the hero card;
 * the CSS turns those into movement. Only with a fine pointer and motion welcome.
 */
export function HeroMotion() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const card = ref.current?.closest<HTMLElement>(".ph-card");
    if (!card || !document.documentElement.classList.contains("motion")) return;
    const fine = window.matchMedia("(pointer: fine) and (min-width: 901px)").matches;

    let frame = 0;
    let mx = 0;
    let my = 0;
    const paint = () => {
      frame = 0;
      card.style.setProperty("--mx", mx.toFixed(3));
      card.style.setProperty("--my", my.toFixed(3));
      card.style.setProperty("--sy", Math.min(window.scrollY, 900).toFixed(0));
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const onMove = (e: PointerEvent) => {
      const r = card.getBoundingClientRect();
      mx = (e.clientX - r.left) / r.width - 0.5;
      my = (e.clientY - r.top) / r.height - 0.5;
      queue();
    };
    const onLeave = () => {
      mx = 0;
      my = 0;
      queue();
    };

    if (fine) {
      card.addEventListener("pointermove", onMove);
      card.addEventListener("pointerleave", onLeave);
    }
    window.addEventListener("scroll", queue, { passive: true });
    paint();
    return () => {
      cancelAnimationFrame(frame);
      card.removeEventListener("pointermove", onMove);
      card.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", queue);
    };
  }, []);

  return <span ref={ref} hidden />;
}
