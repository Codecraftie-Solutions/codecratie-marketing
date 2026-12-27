import { pageMetadata } from "@/lib/utils/metadata";
import { site } from "@/lib/constants/site";
import { academy } from "@/lib/data/content";
import { PageHead } from "@/components/layout/PageHead";

export const metadata = pageMetadata({
  title: "Academy",
  description: "CodeCraftie Academy is the training arm of Code-Craftie Solutions. It runs on its own website.",
  path: "/academy",
});

export default function Page() {
  return (
    <>
      <PageHead note={["CodeCraftie Academy", "Our training arm", "Beginners welcome"]} title={academy.title} lede={academy.text}>
        <div className="ph-actions">
          <a className="ph-btn" href={site.academyUrl} rel="noopener">
            {academy.cta}
            <span className="ph-btn-arrow" aria-hidden="true">
              →
            </span>
          </a>
        </div>
      </PageHead>
      <section className="ph-section" aria-labelledby="prog-h" data-tone="light">
        <div className="wrap">
          <div className="ph-head">
            <span className="ph-count" aria-hidden="true">
              01—02
            </span>
            <h2 id="prog-h">The programme</h2>
          </div>
          <div className="ph-bento">
            <article className="ph-tile ph-tile-lime ac-tile" data-reveal="rise">
              <p className="ac-big">
                8 <span>weeks</span>
              </p>
              <p>of Software Engineering and AI Foundations, from complete beginner to first real projects.</p>
            </article>
            <article className="ph-tile ph-tile-petrol ac-tile" data-reveal="rise" style={{ "--d": "100ms" } as React.CSSProperties}>
              <p className="ac-big">
                2 <span>a week</span>
              </p>
              <p>live sessions, with Career Launch and 1:1 Pro adding portfolio reviews and interview preparation.</p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
