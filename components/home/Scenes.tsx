"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useRef } from "react";
import { caseStudies, type CaseStudy } from "@/lib/data/work";
import { founder, serviceGroups } from "@/lib/data/content";
import { products } from "@/lib/data/products";
import { Mark } from "@/components/brand/Logo";
import { ReelVideo } from "@/components/home/ReelVideo";
import { Roll } from "@/components/motion/Roll";
import { useScene } from "@/components/motion/useScene";

/**
 * The homepage after the opening, as a run of scroll scenes. Each scene sets
 * --p (0 to 1) on itself and the CSS reads it, so the scenes stay light. With
 * motion reduced each one is shown complete and still.
 */

const firstSentence = (s: string) => s.split(/(?<=\.)\s/)[0] ?? s;
const two = (n: number) => String(n).padStart(2, "0");

/* ── Chapters: one piece of shipped work per screen ─────────────────────── */

type ChapterProps = { study: CaseStudy; n: number; tone: "dark" | "sage"; video?: { src: string; poster: string } };

function Chapter({ study, n, tone, video }: ChapterProps) {
  const ref = useRef<HTMLElement>(null);
  useScene(ref);
  const still = study.media.kind === "image" ? study.media : null;
  const id = `chp-${study.slug}`;
  return (
    <section ref={ref} className={`scn scn-pinned scn-len-2 chp tone-${tone}`} aria-labelledby={id}>
      <div className="scn-pin chp-pin">
        <p className="chp-intro">
          {firstSentence(study.summary)}{" "}
          <Link href={`/work#${study.slug}`} className="chp-link">
            <Roll>How we built it</Roll>
          </Link>
        </p>
        <p className="chp-specs" aria-hidden="true">
          <span>{study.name}</span>
          <span>{study.kind}</span>
          <span>{study.client === "Own product" ? "Our own product" : `For ${study.client}`}</span>
        </p>

        <p className="chp-num" aria-hidden="true">
          {two(n)}
        </p>
        <div className={video ? "chp-frame chp-frame-tall" : "chp-frame"}>
          {video ? (
            <>
              <Image src={video.poster} alt={`A ${study.name} video`} fill sizes="(max-width: 760px) 50vw, 320px" />
              <ReelVideo src={video.src} />
            </>
          ) : (
            still && <Image src={still.src} alt={still.alt} fill sizes="(max-width: 760px) 92vw, 900px" />
          )}
        </div>
        <p className="chp-label" aria-hidden="true">
          {study.client === "Own product" ? "Own product" : study.client}
        </p>

        <h2 id={id} className="chp-title">
          <span>{study.name}</span>
        </h2>
      </div>
    </section>
  );
}

export function Chapters() {
  const by = (slug: string) => caseStudies.find((s) => s.slug === slug);
  const cf = by("catalogflow");
  const shaida = by("shaida");
  const wdni = by("wdni");
  return (
    <div id="work">
      {cf && (
        <Chapter
          study={cf}
          n={1}
          tone="dark"
          video={{ src: "/work/catalogflow/iggy-homes-property-tour.mp4", poster: "/work/catalogflow/iggy-homes-property-tour.jpg" }}
        />
      )}
      {shaida && <Chapter study={shaida} n={2} tone="sage" />}
      {wdni && <Chapter study={wdni} n={3} tone="dark" />}
    </div>
  );
}

/* ── The rest of the work, as a numbered list ────────────────────────────── */

export function MoreWork() {
  const ref = useRef<HTMLElement>(null);
  useScene(ref, undefined, "pass");
  const shown = new Set(["catalogflow", "shaida", "wdni"]);
  const rest = caseStudies.filter((s) => !shown.has(s.slug));
  if (!rest.length) return null;
  return (
    <section ref={ref} className="scn more tone-sage" aria-labelledby="more-h">
      <div className="wrap more-inner">
        <div className="more-head">
          <h2 id="more-h">And more we have shipped</h2>
          <Link className="chp-link" href="/work">
            <Roll>All case studies</Roll>
          </Link>
        </div>
        <ol className="more-list">
          {rest.map((s, i) => (
            <li key={s.slug} className="more-row">
              <Link href={`/work#${s.slug}`}>
                <span className="more-no">{two(i + 4)}</span>
                <span className="more-name">{s.name}</span>
                <span className="more-kind">{s.kind}</span>
                <span className="more-client">{s.client === "Own product" ? "Own product" : s.client}</span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ── In numbers: one big figure that counts through a few facts ───────────── */

const ownProducts = caseStudies.filter((s) => s.client === "Own product").length;
const serviceCount = serviceGroups.reduce((n, g) => n + g.items.length, 0);
/** Every figure comes from the site's own data, so it stays true as that changes. */
export type Fact = { value: number; unit: string; text: string };
const FACTS: Fact[] = [
  { value: 7, unit: "years", text: "building production software in TypeScript, Node.js, React and PostgreSQL" },
  { value: caseStudies.length, unit: "projects", text: "shipped and shown in our work, for clients and for ourselves" },
  { value: ownProducts, unit: "products", text: "of our own that we build, host and keep running" },
  { value: serviceCount, unit: "services", text: "from a first website to fixing the software you already have" },
];

export function Numbers({ facts = FACTS, note = "// in numbers" }: { facts?: Fact[]; note?: string } = {}) {
  const ref = useRef<HTMLElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const unit = useRef<HTMLSpanElement>(null);
  const shownAt = useRef("");
  useScene(ref, (p) => {
    const root = ref.current;
    if (!root) return;
    const seg = Math.min(facts.length - 1, Math.floor(p * facts.length));
    const local = p * facts.length - seg;
    const fact = facts[seg]!;
    // Count up in the first part of each fact, then hold.
    const value = Math.round(fact.value * Math.min(1, local / 0.45));
    const key = `${seg}:${value}`;
    if (key === shownAt.current) return;
    shownAt.current = key;
    if (num.current) num.current.textContent = String(value);
    if (unit.current) unit.current.textContent = fact.unit;
    root.querySelectorAll<HTMLElement>(".num-fact").forEach((el, i) => el.classList.toggle("on", i === seg));
    root.querySelectorAll<HTMLElement>(".num-tick").forEach((el, i) => el.classList.toggle("on", i <= seg));
  });
  const last = facts[facts.length - 1]!;
  const len = facts.length > 2 ? "scn-len-3" : "scn-len-2";
  return (
    <section ref={ref} className={`scn scn-pinned ${len} num tone-dark`} aria-labelledby="num-h">
      <div className="scn-pin num-pin">
        <h2 id="num-h" className="num-note">
          {note}
        </h2>
        <p className="num-big" aria-hidden="true">
          <span ref={num}>{last.value}</span>
          <span ref={unit} className="num-unit">
            {last.unit}
          </span>
        </p>
        <ul className="num-facts">
          {facts.map((f, i) => (
            <li key={f.unit} className={i === facts.length - 1 ? "num-fact on" : "num-fact"}>
              <span className="sr-only">
                {f.value} {f.unit}{" "}
              </span>
              {f.text}
            </li>
          ))}
        </ul>
        <div className="num-gauge" aria-hidden="true">
          {facts.map((f) => (
            <span key={f.unit} className="num-tick on" />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── What we do: the title splits to the edges, then the list wipes in ───── */

export function WhatWeDo() {
  const ref = useRef<HTMLElement>(null);
  const rows = useRef<HTMLElement[] | null>(null);
  useScene(ref, (p) => {
    const root = ref.current;
    if (!root) return;
    rows.current ??= Array.from(root.querySelectorAll<HTMLElement>(".wwd-row"));
    const list = rows.current;
    // Rows are ticked in one by one after the panel has wiped in.
    const lit = Math.round(Math.min(1, Math.max(0, (p - 0.55) / 0.35)) * list.length);
    list.forEach((r, i) => r.classList.toggle("on", i < lit));
  });
  let n = 0;
  return (
    <section ref={ref} id="services" className="scn scn-pinned scn-len-3 wwd" aria-labelledby="wwd-h">
      <div className="scn-pin wwd-pin">
        <div className="wwd-split" aria-hidden="true">
          <span className="wwd-l">What</span>
          <span className="wwd-mark">
            <Mark size={200} />
          </span>
          <span className="wwd-r">we do</span>
        </div>
        <p className="wwd-lede">
          Most of our clients arrive with a problem, not a specification. We work out what to build, build it, and keep
          it running.
        </p>

        <div className="wwd-panel tone-sage">
          <div className="wwd-head">
            <h2 id="wwd-h">What we do</h2>
            <p>Three kinds of work. Tell us the problem and we will tell you which it is.</p>
          </div>
          <div className="wwd-groups">
            {serviceGroups.map((g) => (
              <div key={g.title} className="wwd-group">
                <h3>{g.title}</h3>
                <ol>
                  {g.items.map((s) => {
                    n += 1;
                    return (
                      <li key={s.id} id={s.id} className="wwd-row" title={s.text}>
                        <span className="wwd-no">{two(n)}</span>
                        <span>{s.title}</span>
                      </li>
                    );
                  })}
                </ol>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Who you work with: the words light up as you read down ──────────────── */

export function FounderScene() {
  const ref = useRef<HTMLElement>(null);
  const words = useRef<HTMLElement[] | null>(null);
  const lit = useRef(-1);
  useScene(
    ref,
    (p) => {
      const root = ref.current;
      if (!root) return;
      words.current ??= Array.from(root.querySelectorAll<HTMLElement>(".sw"));
      const list = words.current;
      const n = Math.round(Math.min(1, Math.max(0, (p - 0.18) / 0.5)) * list.length);
      if (n === lit.current) return;
      lit.current = n;
      // The last few words read are picked out, like a reading finger.
      list.forEach((w, i) => {
        w.classList.toggle("on", i < n);
        w.classList.toggle("now", i < n && i >= n - 5);
      });
    },
    "pass"
  );
  const text = founder.text.join(" ");
  return (
    <section ref={ref} className="scn fdr tone-dark" aria-labelledby="fdr-h">
      <div className="wrap fdr-inner">
        <div className="fdr-side">
          <h2 id="fdr-h" className="fdr-note">
            {"// who you work with"}
          </h2>
          <div className="fdr-photo">
            <Image src={founder.photo} alt={`${founder.name}, ${founder.role}`} fill sizes="160px" />
          </div>
          <p className="fdr-sign">
            {founder.name}
            <span>{founder.role}</span>
          </p>
          <a className="chp-link" href={founder.linkedin} rel="noopener">
            <Roll>Ignatius on LinkedIn</Roll>
          </a>
        </div>
        <p className="fdr-text">
          {text.split(" ").map((w, i) => (
            <Fragment key={i}>
              <span className="sw">{w}</span>{" "}
            </Fragment>
          ))}
        </p>
      </div>
    </section>
  );
}

/* ── Our own products: names stacked on the left, one shown at a time ─────── */

function ProductVisual({ name }: { name: string }) {
  const p = products.find((x) => x.name === name)!;
  const v = p.feature?.visual;
  if (v?.kind === "reels") {
    return (
      <div className="prd-reels">
        {v.items.map((r) => (
          <div className="prd-reel" key={r.src}>
            <Image src={r.src} alt={r.alt} fill sizes="(max-width: 760px) 28vw, 200px" />
            {r.video && <ReelVideo src={r.video} />}
          </div>
        ))}
      </div>
    );
  }
  // A product without its own picture uses its case study's, or a plain name card.
  const shot =
    v?.kind === "shot"
      ? v
      : (() => {
          const m = caseStudies.find((c) => c.name === name)?.media;
          return m?.kind === "image" ? m : null;
        })();
  if (shot) {
    return (
      <div className="prd-shot">
        <Image src={shot.src} alt={shot.alt} fill sizes="(max-width: 760px) 92vw, 640px" />
      </div>
    );
  }
  return (
    <div className="prd-card tone-dark" aria-hidden="true">
      <span>{p.name}</span>
      <span className="prd-card-status">{p.status}</span>
    </div>
  );
}

export function ProductReel({ heading = "We run our own products too" }: { heading?: string }) {
  const ref = useRef<HTMLElement>(null);
  const at = useRef(-1);
  useScene(ref, (p) => {
    const root = ref.current;
    if (!root) return;
    const i = Math.min(products.length - 1, Math.floor(p * products.length * 0.999));
    if (i === at.current) return;
    at.current = i;
    root.querySelectorAll<HTMLElement>(".prd-name, .prd-panel").forEach((el) => el.classList.toggle("on", Number(el.dataset.i) === i));
  });
  return (
    <section ref={ref} className="scn scn-pinned scn-len-3 prd tone-sage" aria-labelledby="prd-h">
      <div className="scn-pin prd-pin">
        <div className="prd-head">
          <h2 id="prd-h">{heading}</h2>
          <p>Building and running our own software keeps us honest about what it takes to keep something working.</p>
        </div>
        <ol className="prd-names" aria-hidden="true">
          {products.map((p, i) => (
            <li key={p.name} data-i={i} className={i === 0 ? "prd-name on" : "prd-name"}>
              <span className="prd-no">{two(i + 1)}</span>
              <span className="prd-word">{p.name}</span>
            </li>
          ))}
        </ol>
        <div className="prd-stage">
          {products.map((p, i) => (
            <article key={p.name} data-i={i} className={i === 0 ? "prd-panel on" : "prd-panel"}>
              <ProductVisual name={p.name} />
              <div className="prd-text">
                <h3>
                  {p.name} <span className="prd-status">{p.status}</span>
                </h3>
                <p>{p.what}</p>
                <p className="prd-who">{p.who}</p>
                <p className="prd-links">
                  <a className="chp-link" href={p.url} rel="noopener">
                    <Roll>{p.linkLabel}</Roll>
                  </a>
                  {p.feature?.caseStudy && (
                    <Link className="chp-link" href={`/work#${p.feature.caseStudy}`}>
                      <Roll>How we built it</Roll>
                    </Link>
                  )}
                  {p.more && (
                    <a className="chp-link" href={p.more.url} rel="noopener">
                      <Roll>{p.more.label}</Roll>
                    </a>
                  )}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
