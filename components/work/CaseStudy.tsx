import Image from "next/image";
import type { CSSProperties } from "react";
import type { CaseStudy as Study, Media } from "@/lib/data/work";
import { ReelVideo } from "@/components/home/ReelVideo";

function Visual({ media }: { media: Media }) {
  switch (media.kind) {
    case "reels":
      return (
        <div className="cs-reels">
          {media.items.map((r, i) => (
            <div className="cs-reel" key={r.src}>
              <Image src={r.src} alt={r.alt} fill sizes="(max-width: 900px) 28vw, 180px" />
              {i === 0 && <ReelVideo src="/work/catalogflow/amara-leather-flash-sale.mp4" />}
            </div>
          ))}
        </div>
      );
    case "video":
      return (
        <div className="cs-shot">
          <video src={media.src} poster={media.poster} muted loop playsInline autoPlay aria-label={media.alt} />
        </div>
      );
    case "image":
      return (
        <div className="cs-shot">
          <Image src={media.src} alt={media.alt} fill sizes="(max-width: 900px) 92vw, 600px" />
        </div>
      );
    case "cover":
      return (
        <div className="cs-shot cs-cover" style={{ background: media.bg, color: media.fg }}>
          <span>{media.label}</span>
        </div>
      );
  }
}

/**
 * One project on /work, in the petrol look: its number and name, the picture
 * in an outlined frame with a hard shadow, then the facts and what it is built
 * with. Odd entries put the picture on the right.
 */
export function CaseStudy({ study, n }: { study: Study; n: number }) {
  return (
    <article
      className={n % 2 ? "cs cs-flip" : "cs"}
      id={study.slug}
      aria-labelledby={`${study.slug}-h`}
      data-tone={n % 2 ? "light" : "lime"}
    >
      <div className="cs-visual" data-reveal="rise" data-vt style={{ viewTransitionName: `case-${study.slug}` } as CSSProperties}>
        <Visual media={study.media} />
      </div>
      <div className="cs-text" data-reveal="rise" style={{ "--d": "120ms" } as CSSProperties}>
        <p className="ph-kicker">
          {String(n + 1).padStart(2, "0")} · {study.client === "Own product" ? "Our own product" : study.client} · {study.kind}
        </p>
        <h2 id={`${study.slug}-h`}>{study.name}</h2>
        <p className="cs-summary">{study.summary}</p>
        {study.facts.length > 0 && (
          <dl className="cs-facts">
            {study.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.text}</dd>
              </div>
            ))}
          </dl>
        )}
        {study.stack.length > 0 && (
          <ul className="cs-stack" aria-label="Built with">
            {study.stack.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        )}
        {study.url && (
          <a className="ph-btn" href={study.url} rel="noopener">
            Visit {study.name}
          </a>
        )}
      </div>
    </article>
  );
}
