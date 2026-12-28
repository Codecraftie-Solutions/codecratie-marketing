import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { PageHead } from "@/components/layout/PageHead";
import { Roll } from "@/components/motion/Roll";
import { StickerDrag } from "@/components/home/StickerDrag";

/** Screenshots of real work, scattered on the table: [src, label, link, left %, top px, tilt]. */
const MESS: [string, string, string, number, number, number][] = [
  ["/work/catalogflow/nka-studio-gallery-poster.jpg", "CatalogFlow", "/work#catalogflow", 4, 40, -14],
  ["/work/wdni/hero.jpg", "WDNI Mobility", "/work#wdni", 22, 150, 9],
  ["/work/shaida/restore-register.jpg", "Shaida", "/work#shaida", 41, 20, -6],
  ["/work/sunivera/home-hero.jpg", "Sunivera", "/work#sunivera", 60, 170, 12],
  ["/work/experimentlab/results-verdict.jpg", "ExperimentLab", "/work#experimentlab", 77, 50, -10],
  ["/work/sand2keys/home-search.jpg", "Sand2Keys", "/work#sand2keys", 12, 290, 6],
  ["/work/catalogflow/amara-leather-flash-sale.jpg", "CatalogFlow", "/products", 68, 320, -4],
];

export default function NotFound() {
  return (
    <>
      <PageHead
        note={["404", "Page not found"]}
        title="This page isn't here."
        lede="The link may be old, or the address may have a typo. These will get you back on track."
      >
        <div className="ph-actions ph-actions-center">
          <Link className="ph-btn" href="/">
            <Roll>Go to the home page</Roll>
          </Link>
          <Link className="ph-btn ph-btn-ghost" href="/work">
            <Roll>See our work</Roll>
          </Link>
          <Link className="ph-btn ph-btn-ghost" href="/start">
            <Roll>Start a project</Roll>
          </Link>
        </div>
      </PageHead>
      <section className="ph-section nf-table" data-tone="light" aria-label="Some of our work">
        <div className="wrap">
          <p className="ph-hand nf-note" aria-hidden="true">
            while you&apos;re here, tidy these into a pile ↓
          </p>
          <div className="nf-mess" data-drag-area>
            <StickerDrag stay />
            <ul className="ph-stickers">
              {MESS.map(([src, label, href, left, top, tilt], i) => (
                <li
                  key={src}
                  className="ph-sticker nf-sticker"
                  style={{ left: `${left}%`, top, "--tilt": `${tilt}deg`, "--n": i, "--depth": 0, "--lift": 0 } as CSSProperties}
                >
                  <Link href={href}>
                    <span className="ph-sticker-img">
                      <Image src={src} alt="" fill sizes="180px" style={{ objectPosition: "left top" }} />
                    </span>
                    <span className="ph-sticker-label">{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
