import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { site } from "@/lib/constants/site";
import { cta, hero, process, serviceGroups } from "@/lib/data/content";
import { caseStudies, type CaseStudy } from "@/lib/data/work";
import { ReelVideo } from "@/components/home/ReelVideo";
import { HeroMotion } from "@/components/home/HeroMotion";
import { StickerDrag } from "@/components/home/StickerDrag";
import { Roll } from "@/components/motion/Roll";

/**
 * The homepage in the "Petrol" look: a framed hero with real project
 * screenshots pinned around the headline like stickers, services as a bento,
 * one featured project on a petrol band, three more as cards, then the ask.
 * Everything shown comes from lib/data, so it only ever shows real work.
 */

const bySlug = (slug: string) => caseStudies.find((s) => s.slug === slug);
const firstSentence = (s: string) => s.split(/(?<=\.)\s/)[0] ?? s;
const vt = (slug: string) => ({ viewTransitionName: `case-${slug}` }) as CSSProperties;

type Sticker = { src: string; label: string; href: string; pos: string; fit?: string };
const STICKERS: Sticker[] = [
  { src: "/work/catalogflow/nka-studio-gallery-poster.jpg", label: "CatalogFlow", href: "/work#catalogflow", pos: "ph-st-1" },
  { src: "/work/wdni/hero.jpg", label: "WDNI Mobility", href: "/work#wdni", pos: "ph-st-2", fit: "30% top" },
  { src: "/work/shaida/restore-register.jpg", label: "Shaida", href: "/work#shaida", pos: "ph-st-3", fit: "left top" },
  { src: "/work/sunivera/home-hero.jpg", label: "Sunivera", href: "/work#sunivera", pos: "ph-st-4", fit: "left top" },
];

export function PetrolHero() {
  return (
    <section className="ph-hero" aria-labelledby="ph-hero-h" data-tone="light">
      <div className="ph-card">
        <HeroMotion />
        <StickerDrag />
        <p className="ph-hand ph-drag-hint" aria-hidden="true">
          go on, drag one ↖
        </p>
        <div className="ph-hero-copy">
          <p className="ph-kicker">Software studio · Lagos</p>
          <h1 id="ph-hero-h">{hero.title}</h1>
          <p className="ph-hero-sub">{hero.short}</p>
          <div className="ph-actions">
            <Link className="ph-btn" href="/start">
              <Roll>{hero.primary}</Roll>
              <span className="ph-btn-arrow" aria-hidden="true">
                →
              </span>
            </Link>
            <Link className="ph-btn ph-btn-ghost" href="/work">
              <Roll>{hero.secondary}</Roll>
            </Link>
          </div>
        </div>
        <ul className="ph-stickers" aria-label="Some of our work">
          {STICKERS.map((s, i) => (
            <li key={s.label} className={`ph-sticker ${s.pos}`} style={{ "--n": i } as CSSProperties}>
              <Link href={s.href}>
                <span className="ph-sticker-img">
                  <Image src={s.src} alt="" fill sizes="240px" style={{ objectPosition: s.fit ?? "center top" }} />
                </span>
                <span className="ph-sticker-label">{s.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Client names straight from the case studies, so the list only ever shows real work. */
export function PetrolClients() {
  const clients = caseStudies.filter((s) => s.client !== "Own product");
  if (!clients.length) return null;
  return (
    <div className="ph-clients" data-tone="light">
      <div className="wrap ph-clients-inner">
        <p id="ph-clients-label">Built for</p>
        <ul aria-labelledby="ph-clients-label">
          {clients.map((s) => (
            <li key={s.slug}>
              <Link href={`/work#${s.slug}`}>{s.client}</Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const TONES = ["ph-tile-lime", "ph-tile-line", "ph-tile-petrol"];

export function PetrolServices() {
  return (
    <section className="ph-section" id="services" aria-labelledby="ph-services-h" data-tone="light">
      <div className="wrap">
        <div className="ph-head">
          <span className="ph-count" aria-hidden="true">
            01—03
          </span>
          <h2 id="ph-services-h">
            Everything your software needs,{" "}
            <span className="ph-scribble" data-reveal="draw">
              in one place
              <svg viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
                <path d="M4 15 C 60 5, 110 21, 160 12 S 250 5, 296 14" pathLength={1} />
              </svg>
            </span>
          </h2>
        </div>
        <div className="ph-bento">
          {serviceGroups.map((g, i) => (
            <article
              key={g.title}
              className={`ph-tile ${TONES[i % TONES.length]}`}
              data-reveal="rise"
              style={{ "--d": `${i * 90}ms` } as CSSProperties}
            >
              <span className="ph-tile-n" aria-hidden="true">
                0{i + 1}
              </span>
              <h3>{g.title}</h3>
              <p>{g.intro}</p>
              <ul className="ph-tile-list">
                {g.items.map((s) => (
                  <li key={s.id} id={s.id}>
                    {s.title}
                  </li>
                ))}
              </ul>
            </article>
          ))}
          <figure className="ph-tile ph-tile-shot" data-reveal="rise" style={{ "--d": "270ms" } as CSSProperties}>
            <Image
              src="/work/experimentlab/results-verdict.jpg"
              alt="ExperimentLab, one of our own products, giving a test result in plain words"
              fill
              sizes="(max-width: 900px) 92vw, 560px"
            />
            <figcaption className="ph-tag">ExperimentLab · our own product</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

export function PetrolFeature() {
  const wdni = bySlug("wdni");
  if (!wdni) return null;
  return (
    <section className="ph-band" aria-labelledby="ph-feature-h" data-tone="petrol">
      <div className="wrap ph-feature">
        <div className="ph-feature-copy">
          <p className="ph-kicker ph-kicker-lime">Work we have shipped</p>
          <h2 id="ph-feature-h">{wdni.name}</h2>
          <p>{wdni.summary}</p>
          <div className="ph-actions">
            <Link className="ph-btn" href={`/work#${wdni.slug}`}>
              <Roll>How we built it</Roll>
            </Link>
          </div>
          <p className="ph-hand ph-hand-lime" aria-hidden="true" data-reveal="write">
            real projects, not stock photos ↘
          </p>
        </div>
        <div className="ph-feature-shot" data-reveal="swing">
          <div className="ph-feature-img" style={vt(wdni.slug)}>
            <Image
              src="/work/wdni/hero.jpg"
              alt="The WDNI Mobility home page: book a seat on a scheduled trip with a verified woman driver"
              fill
              sizes="(max-width: 900px) 92vw, 560px"
            />
          </div>
          <Link href="/work#catalogflow" className="ph-sticker ph-sticker-overlap">
            <span className="ph-sticker-img ph-sticker-tall">
              <Image src="/work/catalogflow/amara-leather-flash-sale.jpg" alt="" fill sizes="160px" />
            </span>
            <span className="ph-sticker-label">CatalogFlow</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

function WorkCard({ study, n }: { study: CaseStudy; n: number }) {
  const m = study.media;
  return (
    <li data-reveal="rise" style={{ "--d": `${n * 110}ms` } as CSSProperties}>
      <Link href={`/work#${study.slug}`} className="ph-work-card">
        {m.kind === "reels" ? (
          <span className="ph-work-visual ph-work-reels" style={vt(study.slug)}>
            {m.items.slice(0, 2).map((r, i) => (
              <span key={r.src} className="ph-work-reel">
                <Image src={r.src} alt={r.alt} fill sizes="160px" />
                {i === 0 && <ReelVideo src="/work/catalogflow/amara-leather-flash-sale.mp4" />}
              </span>
            ))}
          </span>
        ) : m.kind === "image" ? (
          <span className="ph-work-visual" style={vt(study.slug)}>
            <Image src={m.src} alt={m.alt} fill sizes="(max-width: 900px) 92vw, 380px" />
          </span>
        ) : null}
        <span className="ph-work-meta">{study.client === "Own product" ? "Our own product" : study.client}</span>
        <span className="ph-work-name">{study.name}</span>
        <span className="ph-work-text">{firstSentence(study.summary)}</span>
      </Link>
    </li>
  );
}

export function PetrolWork() {
  const picks = ["shaida", "catalogflow", "sunivera"].map(bySlug).filter((s): s is CaseStudy => !!s);
  return (
    <section className="ph-section" aria-labelledby="ph-work-h" data-tone="light">
      <div className="wrap">
        <div className="ph-head ph-head-split">
          <h2 id="ph-work-h">More of what we have built</h2>
          <Link className="ph-link" href="/work">
            All case studies →
          </Link>
        </div>
        <p className="ph-hand ph-hand-work" aria-hidden="true" data-reveal="write">
          ↙ it checks our own backups every night
        </p>
        <ul className="ph-work">
          {picks.map((s, i) => (
            <WorkCard key={s.slug} study={s} n={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Puts a hand-drawn circle round one phrase of a sentence, if it is there. */
function circled(text: string, phrase: string) {
  const i = text.indexOf(phrase);
  if (i < 0) return text;
  return (
    <>
      {text.slice(0, i)}
      <span className="ph-circled" data-reveal="draw">
        {phrase}
        <svg viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true">
          <path d="M150 8 C 100 0, 20 6, 8 28 C -2 50, 90 58, 150 52 C 196 46, 200 18, 160 10 C 140 6, 120 8, 104 12" pathLength={1} />
        </svg>
      </span>
      {text.slice(i + phrase.length)}
    </>
  );
}

/** A slow band of everything we do, in big outlined type. Decorative: the same list is in the bento above. */
export function PetrolMarquee() {
  const items = serviceGroups.flatMap((g) => g.items.map((s) => s.title));
  const run = (
    <span className="ph-marquee-run">
      {items.map((t, i) => (
        <span key={t} className={i % 3 === 1 ? "ph-mq-fill" : undefined}>
          {t}
          <span className="ph-mq-dot">✦</span>
        </span>
      ))}
    </span>
  );
  return (
    <div className="ph-marquee" aria-hidden="true">
      <div className="ph-marquee-track">
        {run}
        {run}
      </div>
    </div>
  );
}

export function PetrolCta() {
  const scope = process.find((p) => p.title === "Scope");
  const build = process.find((p) => p.title === "Build");
  return (
    <section className="ph-cta" aria-labelledby="ph-cta-h" data-tone="lime">
      <div className="wrap ph-cta-inner" data-reveal="rise">
        <p className="ph-kicker">{process.map((p) => p.title).join(" · ")}</p>
        <h2 id="ph-cta-h">{cta.title}</h2>
        <p className="ph-cta-text">
          {cta.text} {circled(scope?.get ?? "", "fixed price")} {build?.get}
        </p>
        <div className="ph-actions ph-actions-center">
          <Link className="ph-btn" href="/start">
            <Roll>Start a project</Roll>
          </Link>
          <a className="ph-btn ph-btn-ghost" href={site.whatsapp.url} rel="noopener">
            Chat on WhatsApp
          </a>
          <a className="ph-btn ph-btn-ghost" href={`mailto:${site.contactEmail}`}>
            Email us
          </a>
        </div>
        <p className="ph-hand" aria-hidden="true" data-reveal="write">
          or just send us a WhatsApp ↑
        </p>
      </div>
    </section>
  );
}
