"use client";

import { useEffect, useRef } from "react";
import { useScene } from "@/components/motion/useScene";

/**
 * The name, edge to edge at the foot of every page, rising into place as you
 * reach it. With a mouse, the letters near the pointer are knocked away from
 * it and wobble back when it moves on.
 */
export function FooterWord({ children }: { children: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useScene(ref, undefined, "enter");

  useEffect(() => {
    const box = ref.current;
    if (!box || !document.documentElement.classList.contains("motion")) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const letters = Array.from(box.querySelectorAll<HTMLElement>(".fw-l"));
    let frame = 0;
    let px = -9999;
    let py = -9999;

    const paint = () => {
      frame = 0;
      const reach = box.offsetHeight * 0.9;
      for (const l of letters) {
        const r = l.getBoundingClientRect();
        const dx = r.left + r.width / 2 - px;
        const dy = r.top + r.height / 2 - py;
        const d = Math.hypot(dx, dy);
        if (d < reach && d > 0) {
          const push = (1 - d / reach) ** 1.5;
          l.style.setProperty("--kx", `${(dx / d) * push * 60}px`);
          l.style.setProperty("--ky", `${(dy / d) * push * 50 - push * 20}px`);
          l.style.setProperty("--kr", `${(dx / d) * push * 24}deg`);
        } else {
          l.style.setProperty("--kx", "0px");
          l.style.setProperty("--ky", "0px");
          l.style.setProperty("--kr", "0deg");
        }
      }
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      queue();
    };
    const onLeave = () => {
      px = py = -9999;
      queue();
    };
    box.addEventListener("pointermove", onMove);
    box.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      box.removeEventListener("pointermove", onMove);
      box.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={ref} className="scn footer-word" aria-hidden="true">
      <span>
        {Array.from(children).map((ch, i) => (
          <span key={i} className="fw-l">
            {ch}
          </span>
        ))}
      </span>
    </div>
  );
}
