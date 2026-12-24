import type { CSSProperties } from "react";
import { isFestive } from "@/lib/data/festive";

const SWAGS = 12;
const COLOURS = ["gold", "red", "green", "blue"];

/**
 * Stars in the hero sky: [left %, top %, size px, kind]. Fixed positions so the
 * page renders the same on the server and in the browser. Kind "s" is a small
 * four-point star, "d" a dot. Those marked m stay on phones.
 */
const STARS: [number, number, number, "s" | "d", boolean][] = [
  [6, 72, 3, "d", true],
  [11, 30, 9, "s", false],
  [19, 88, 2, "d", false],
  [27, 18, 3, "d", false],
  [36, 62, 2, "d", true],
  [44, 92, 8, "s", false],
  [49, 24, 2, "d", true],
  [56, 80, 3, "d", false],
  [61, 14, 10, "s", true],
  [68, 94, 2, "d", true],
  [74, 22, 3, "d", false],
  [83, 86, 9, "s", true],
  [89, 40, 2, "d", false],
  [94, 70, 3, "d", true],
  [97, 16, 8, "s", false],
  [3, 48, 2, "d", false],
];

/** Lights across the top of the hero and a few stars, only during the festive dates. Decorative. */
export function Garland() {
  if (!isFestive()) return null;
  const wire = Array.from({ length: SWAGS }, (_, i) => `Q${i * 100 + 50},40 ${i * 100 + 100},8`).join(" ");
  return (
    <div className="festive-sky" aria-hidden="true">
      {STARS.map(([x, y, size, kind, mobile], i) => (
        <span
          key={i}
          className={`star ${kind === "s" ? "spark" : "dot"}${mobile ? "" : " wide-only"}`}
          style={{ left: `${x}%`, top: `${y}%`, "--s": `${size}px`, "--d": `${(i * 0.71) % 3}s`, "--t": `${2.4 + ((i * 0.53) % 2.2)}s` } as CSSProperties}
        />
      ))}
      <div className="garland">
        <svg viewBox={`0 0 ${SWAGS * 100} 48`} preserveAspectRatio="none">
          <path d={`M0,8 ${wire}`} />
        </svg>
        {Array.from({ length: SWAGS }, (_, i) => (
          <span
            key={i}
            className={`bulb ${COLOURS[i % COLOURS.length]}`}
            style={{ left: `${((i * 100 + 50) / (SWAGS * 100)) * 100}%`, "--i": i } as CSSProperties}
          />
        ))}
      </div>
    </div>
  );
}
