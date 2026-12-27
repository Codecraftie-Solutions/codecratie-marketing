import Link from "next/link";
import { PageHead } from "@/components/layout/PageHead";
import { Roll } from "@/components/motion/Roll";

export default function NotFound() {
  return (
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
  );
}
