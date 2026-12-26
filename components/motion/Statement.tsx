"use client";

import { Fragment, useRef } from "react";
import { useScrollProgress } from "@/components/motion/useScrollProgress";

/**
 * A sentence that lights up letter by letter as it scrolls through the window.
 * Screen readers get the sentence once; with motion reduced it is simply lit.
 */
export function Statement({ text, note }: { text: string; note?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const lit = useRef(0);
  useScrollProgress(
    ref,
    (p) => {
      const letters = ref.current?.querySelectorAll<HTMLElement>(".st-l");
      if (!letters) return;
      const n = Math.round(Math.min(1, p * 1.25) * letters.length);
      if (n === lit.current) return;
      letters.forEach((l, i) => l.classList.toggle("on", i < n));
      lit.current = n;
    },
    { start: 0.85, end: 0.35 }
  );
  const words = text.split(" ");
  return (
    <section className="statement" aria-label={text}>
      <div className="wrap">
        {note && <p className="st-note" aria-hidden="true">{note}</p>}
        <div ref={ref} className="st-text" aria-hidden="true">
          {/* The space sits between the words: inside an inline-block it would collapse. */}
          {words.map((w, wi) => (
            <Fragment key={wi}>
              <span className="st-w">
                {Array.from(w).map((ch, ci) => (
                  <span className="st-l" key={ci}>
                    {ch}
                  </span>
                ))}
              </span>{" "}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
