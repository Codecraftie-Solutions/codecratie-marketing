import { Fragment, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { hero } from "@/lib/data/content";
import { Garland } from "@/components/home/Garland";

/**
 * The opening: what we do, in one sentence, next to work we actually shipped:
 * a client platform in the browser, and a real video made by CatalogFlow on the phone.
 */
export function Hero() {
  return (
    <section className="hero">
      <Garland />
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1 aria-label={hero.title}>
            {hero.title.split(" ").map((word, i) => (
              <Fragment key={i}>
                <span className="w" aria-hidden="true">
                  <span style={{ "--i": i } as CSSProperties}>{word}</span>
                </span>{" "}
              </Fragment>
            ))}
          </h1>
          <p className="hero-sub">{hero.sub}</p>
          <div className="actions">
            <Link className="btn btn-on-dark" href="/start">
              {hero.primary}
            </Link>
            <Link className="btn btn-ghost-dark" href="/work">
              {hero.secondary}
            </Link>
          </div>
        </div>
        <figure className="hero-shot">
          <div className="hero-stage">
            <div className="browser">
              <div className="browser-bar" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <div className="browser-view">
                <Image
                  src="/work/wdni/hero.jpg"
                  alt="The WDNI Mobility home page: book a seat on a scheduled trip with a verified woman driver"
                  fill
                  priority
                  sizes="(max-width: 820px) 90vw, 560px"
                />
              </div>
            </div>
            <div className="phone">
              <video
                src="/work/catalogflow/amara-leather-flash-sale.mp4"
                poster="/work/catalogflow/amara-leather-flash-sale.jpg"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label="A product video made by CatalogFlow for a leather goods store"
              />
            </div>
          </div>
          <figcaption>
            <Link href="/work#wdni">WDNI Mobility</Link>, a booking platform we built for Women Drive Nigeria
            Initiative, and a Reel made by <Link href="/work#catalogflow">CatalogFlow</Link>, our own product.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
