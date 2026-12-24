import type { CSSProperties } from "react";
import { isFestive } from "@/lib/data/festive";

const SWAGS = 12;
const COLOURS = ["gold", "red", "green", "blue"];

/** A string of lights across the top of the hero, only during the festive dates. Decorative. */
export function Garland() {
  if (!isFestive()) return null;
  const wire = Array.from({ length: SWAGS }, (_, i) => `Q${i * 100 + 50},40 ${i * 100 + 100},8`).join(" ");
  return (
    <div className="garland" aria-hidden="true">
      <svg viewBox={`0 0 ${SWAGS * 100} 48`} preserveAspectRatio="none">
        <path d={`M0,8 ${wire}`} />
      </svg>
      {Array.from({ length: SWAGS }, (_, i) => (
        <span
          key={i}
          className={`bulb ${COLOURS[i % COLOURS.length]}`}
          style={{ left: `${((i * 100 + 50) / (SWAGS * 100)) * 100}%`, "--d": `${(i * 0.37) % 1.6}s` } as CSSProperties}
        />
      ))}
    </div>
  );
}
