import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { products, type Product } from "@/lib/data/products";
import { caseStudies } from "@/lib/data/work";
import { ReelVideo } from "@/components/home/ReelVideo";

/** A product's picture: its own if it has one, else its case study's, else a plain name card. */
function Visual({ p }: { p: Product }) {
  const v = p.feature?.visual;
  if (v?.kind === "reels") {
    return (
      <div className="pc-visual pc-reels">
        {v.items.map((r) => (
          <span className="pc-reel" key={r.src}>
            <Image src={r.src} alt={r.alt} fill sizes="(max-width: 900px) 28vw, 180px" />
            {r.video && <ReelVideo src={r.video} />}
          </span>
        ))}
      </div>
    );
  }
  const shot =
    v?.kind === "shot"
      ? v
      : (() => {
          const m = caseStudies.find((c) => c.name === p.name)?.media;
          return m?.kind === "image" ? m : null;
        })();
  if (shot) {
    return (
      <div className="pc-visual">
        <Image src={shot.src} alt={shot.alt} fill sizes="(max-width: 900px) 92vw, 600px" />
      </div>
    );
  }
  return (
    <div className="pc-visual pc-namecard" aria-hidden="true">
      <span>{p.name}</span>
    </div>
  );
}

/** Every product we run, as cards in the petrol look. */
export function ProductCards() {
  return (
    <section className="ph-section" aria-labelledby="pc-h" data-tone="light">
      <div className="wrap">
        <div className="ph-head">
          <span className="ph-count" aria-hidden="true">
            01—{String(products.length).padStart(2, "0")}
          </span>
          <h2 id="pc-h">Built, hosted and kept running by us</h2>
        </div>
        <ul className="pc-grid">
          {products.map((p, i) => (
            <li key={p.name} className="pc" data-reveal="rise" style={{ "--d": `${(i % 2) * 110}ms` } as CSSProperties}>
              <Visual p={p} />
              <div className="pc-text">
                <div className="pc-top">
                  <h3>{p.name}</h3>
                  <span className="pc-status">{p.status}</span>
                </div>
                <p>{p.what}</p>
                <p className="pc-who">{p.who}</p>
                <div className="pc-links">
                  <a className="ph-btn" href={p.url} rel="noopener">
                    {p.linkLabel}
                  </a>
                  {p.feature?.caseStudy && (
                    <Link className="ph-link" href={`/work#${p.feature.caseStudy}`}>
                      How we built it
                    </Link>
                  )}
                  {p.more && (
                    <a className="ph-link" href={p.more.url} rel="noopener">
                      {p.more.label}
                    </a>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
