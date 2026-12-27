import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { HeroMotion } from "@/components/home/HeroMotion";
import { StickerDrag } from "@/components/home/StickerDrag";

export type PageSticker = { src: string; label: string; href: string; fit?: string };

/**
 * The title block at the top of every page other than home: a smaller copy of
 * the homepage's framed card, with a short kicker, the title, a lede, and up
 * to two real screenshots pinned either side as stickers.
 */
export function PageHead({
  title,
  lede,
  note,
  stickers = [],
  children,
}: {
  title: React.ReactNode;
  lede?: string;
  note?: string[];
  stickers?: PageSticker[];
  children?: React.ReactNode;
}) {
  return (
    <section className="ph-hero ph-page" data-tone="light">
      <div className="ph-card ph-card-page">
        {stickers.length > 0 && <HeroMotion />}
        {stickers.length > 0 && <StickerDrag />}
        <div className="ph-hero-copy">
          {note && <p className="ph-kicker">{note.join(" · ")}</p>}
          <h1>{title}</h1>
          {lede && <p className="ph-hero-sub">{lede}</p>}
          {children}
        </div>
        {stickers.length > 0 && (
          <ul className="ph-stickers ph-stickers-page" aria-label="Some of our work">
            {stickers.slice(0, 2).map((s, i) => (
              <li key={s.label} className={`ph-sticker ph-ps-${i + 1}`} style={{ "--n": i } as CSSProperties}>
                <Link href={s.href}>
                  <span className="ph-sticker-img">
                    <Image src={s.src} alt="" fill sizes="200px" style={{ objectPosition: s.fit ?? "center top" }} />
                  </span>
                  <span className="ph-sticker-label">{s.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
