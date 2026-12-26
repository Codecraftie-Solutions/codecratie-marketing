"use client";

import Link from "next/link";
import { useRef, type PointerEvent } from "react";
import { hero } from "@/lib/data/content";
import { Roll } from "@/components/motion/Roll";
import { useScrollProgress } from "@/components/motion/useScrollProgress";

/**
 * The opening, as a sheet on the drafting table: what we do in one sentence,
 * and the whole job in one picture. FIG. 1 is the plan, drawn in dashed lines;
 * FIG. 2 is the build, a real video made by CatalogFlow, our own product.
 * The pointer leaves dimension lines on the grid. With motion reduced,
 * everything is shown finished and still.
 */
export function Workshop() {
  const sheet = useRef<HTMLElement>(null);
  const figure = useRef<HTMLDivElement>(null);

  useScrollProgress(figure, (p) => figure.current?.style.setProperty("--p", p.toFixed(3)), { start: 0.6, end: 0 });

  const onPointer = (e: PointerEvent<HTMLElement>) => {
    const el = sheet.current;
    if (!el || e.pointerType !== "mouse" || !document.documentElement.classList.contains("motion")) return;
    const r = el.getBoundingClientRect();
    const x = Math.round(e.clientX - r.left);
    const y = Math.round(e.clientY - r.top);
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
    const out = el.querySelector(".ws-xy");
    if (out) out.textContent = `x ${String(x).padStart(4, "0")} · y ${String(y).padStart(4, "0")}`;
  };

  const words = hero.title.split(" ");
  const lead = words.slice(0, -2).join(" ");
  const marked = words.slice(-2).join(" ");

  return (
    <section ref={sheet} className="ws-hero" onPointerMove={onPointer} onPointerLeave={() => sheet.current?.classList.remove("aim")} onPointerEnter={() => sheet.current?.classList.add("aim")}>
      <div className="ws-aim" aria-hidden="true">
        <span className="ws-aim-x" />
        <span className="ws-aim-y" />
        <span className="ws-xy">x 0000 · y 0000</span>
      </div>
      <div className="wrap ws-grid">
        <div className="ws-copy">
          <p className="ws-note" aria-hidden="true">
            <span>{"// a software studio in Lagos"}</span>
          </p>
          <h1>
            {lead} <em className="ws-mark">{marked}</em>
          </h1>
          <p className="ws-sub">{hero.sub}</p>
          <div className="actions">
            <Link className="btn btn-primary" href="/start">
              <Roll>{hero.primary}</Roll>
            </Link>
            <Link className="btn btn-secondary" href="/work">
              <Roll>{hero.secondary}</Roll>
            </Link>
          </div>
        </div>

        <div ref={figure} className="ws-figure">
          <div className="ws-figs">
            <figure className="ws-fig ws-plan" aria-hidden="true">
              <svg viewBox="0 0 160 290" className="ws-wire">
                <rect x="4" y="4" width="152" height="282" rx="24" pathLength={100} />
                <rect x="18" y="30" width="124" height="104" pathLength={100} />
                <rect x="18" y="148" width="84" height="10" pathLength={100} />
                <rect x="18" y="168" width="60" height="8" pathLength={100} />
                <rect x="18" y="190" width="124" height="28" rx="4" pathLength={100} />
                <rect x="18" y="246" width="124" height="22" rx="11" pathLength={100} />
              </svg>
              <figcaption>FIG. 1 · the plan</figcaption>
            </figure>

            <div className="ws-dim" aria-hidden="true">
              <span className="ws-dim-label">plan → build</span>
              <span className="ws-dim-line">
                <i />
              </span>
              <span className="ws-dim-note">{"// we keep it running"}</span>
            </div>

            <figure className="ws-fig ws-build">
              <div className="ws-phone">
                <video
                  src="/work/catalogflow/amara-leather-flash-sale.mp4"
                  poster="/work/catalogflow/amara-leather-flash-sale.jpg"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label="A product video made by CatalogFlow, our own product, for a leather goods store"
                />
              </div>
              <figcaption>
                FIG. 2 · the build, by <Link href="/work#catalogflow">CatalogFlow</Link>
              </figcaption>
            </figure>
          </div>

          <dl className="ws-block" aria-label="Title block">
            <div>
              <dt>Drawn by</dt>
              <dd>Code-Craftie</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>Lagos, NG</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd className="ws-shipped">Shipped</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
