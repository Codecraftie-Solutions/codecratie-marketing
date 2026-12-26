"use client";

import { useRef } from "react";
import { useScene } from "@/components/motion/useScene";

/** The name, edge to edge at the foot of every page, rising into place as you reach it. */
export function FooterWord({ children }: { children: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useScene(ref, undefined, "enter");
  return (
    <div ref={ref} className="scn footer-word" aria-hidden="true">
      <span>{children}</span>
    </div>
  );
}
