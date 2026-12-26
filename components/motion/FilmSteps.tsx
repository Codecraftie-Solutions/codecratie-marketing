"use client";

import { useRef } from "react";
import { process } from "@/lib/data/content";
import { useScrollProgress } from "@/components/motion/useScrollProgress";

/**
 * "How a project runs" as a film strip: the section holds still while the
 * steps slide past, and a ruler of ticks fills in as you scroll. On narrow
 * screens, or with motion reduced, it is a plain list.
 */
export function FilmSteps() {
  const pin = useRef<HTMLElement>(null);
  const strip = useRef<HTMLOListElement>(null);
  const active = useRef(-1);

  useScrollProgress(
    pin,
    (p) => {
      const el = pin.current;
      const track = strip.current;
      if (!el || !track) return;
      el.style.setProperty("--fp", p.toFixed(4));
      const shift = Math.max(0, track.scrollWidth - track.clientWidth);
      track.style.setProperty("--shift", `${(-shift * p).toFixed(1)}px`);
      const i = Math.min(process.length - 1, Math.floor(p * process.length));
      if (i !== active.current) {
        track.querySelectorAll("li").forEach((li, k) => li.classList.toggle("on", k <= i));
        active.current = i;
      }
    },
    { start: 0, end: 1 }
  );

  return (
    <section ref={pin} className="film" aria-labelledby="process-h">
      <div className="film-stick">
        <div className="wrap film-head">
          <p className="film-note" aria-hidden="true">{"// from the first chat to keeping it running"}</p>
          <h2 id="process-h">How a project runs</h2>
        </div>
        <div className="wrap">
          <div className="film-ruler" aria-hidden="true">
            <span className="film-fill" />
          </div>
          <ol ref={strip} className="film-strip">
            {process.map((s, i) => (
              <li key={s.title}>
                <span className="film-no" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <p className="film-get">{s.get}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
