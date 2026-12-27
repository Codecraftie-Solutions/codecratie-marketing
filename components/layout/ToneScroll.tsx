"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Colour by section. Every section carries data-tone ("light", "lime" or
 * "petrol"); whichever one is crossing the middle of the window sets
 * data-tone on <html>, and the CSS fades the page (and the header, once
 * scrolled) to that colour. Sections lose their own backgrounds while this
 * runs (html.tones), so one colour flows behind everything; without script
 * each section simply keeps its own background.
 */
export function ToneScroll() {
  const path = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-tone]"));
    if (!sections.length || !("IntersectionObserver" in window)) return;

    const set = (tone: string | undefined) => {
      if (tone && root.dataset.tone !== tone) root.dataset.tone = tone;
    };
    // Start with whatever is in the middle of the window now.
    const mid = window.innerHeight / 2;
    set(sections.find((s) => {
      const r = s.getBoundingClientRect();
      return r.top <= mid && r.bottom >= mid;
    })?.dataset.tone ?? sections[0]?.dataset.tone);
    root.classList.add("tones");

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) set((e.target as HTMLElement).dataset.tone);
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [path]);

  return null;
}
