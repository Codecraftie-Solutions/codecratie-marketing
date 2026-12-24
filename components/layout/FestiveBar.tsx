import Link from "next/link";
import { festive, isFestive } from "@/lib/data/festive";

/** A one-line season's greeting above the header, only during the festive dates. */
export function FestiveBar() {
  if (!isFestive()) return null;
  return (
    <div className="festive-bar">
      <p>
        <span className="festive-star" aria-hidden="true">
          ✦
        </span>{" "}
        {festive.message} <Link href={festive.link.href}>{festive.link.label}</Link>
      </p>
    </div>
  );
}
