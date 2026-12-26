"use client";

import { useRef } from "react";
import { useScene } from "@/components/motion/useScene";

/**
 * A plain section that plays as it passes through the window: it sets --p on
 * itself, and the CSS for `.band` (rising titles, rows sliding in) reads it.
 * `tone` paints it as a forest-ink or sage band.
 */
export function Band({
  tone,
  className,
  id,
  labelledBy,
  children,
}: {
  tone?: "dark" | "sage";
  className?: string;
  id?: string;
  labelledBy?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  useScene(ref, undefined, "pass");
  const cls = ["scn", "scn-band", tone && `tone-${tone}`, className].filter(Boolean).join(" ");
  return (
    <section ref={ref} id={id} className={cls} aria-labelledby={labelledBy}>
      {children}
    </section>
  );
}
