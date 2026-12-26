import { pageMetadata } from "@/lib/utils/metadata";
import { caseStudies } from "@/lib/data/work";
import { CaseStudy } from "@/components/work/CaseStudy";
import { PageHead } from "@/components/layout/PageHead";
import { Cta } from "@/components/home/Sections";
import { Band } from "@/components/motion/Band";

export const metadata = pageMetadata({
  title: "Work",
  description: "Case studies from Code-Craftie Solutions: what each project was for, what we built and how it turned out.",
  path: "/work",
});

export default function Page() {
  return (
    <>
      <PageHead
        note={["Case studies", `${caseStudies.length} projects`, "Clients and our own"]}
        title="Work we have shipped"
        lede="Live products and client sites: what each one does and what we built."
      />
      {caseStudies.map((s, i) => (
        <Band key={s.slug} tone={i % 2 ? "sage" : "dark"} className="case-scn">
          <div className="wrap">
            <p className="case-big" aria-hidden="true">
              <span className="case-big-no">{String(i + 1).padStart(2, "0")}</span>
              <span className="case-big-name">{s.name}</span>
            </p>
            <CaseStudy study={s} heading="h2" detailed reveal={false} />
          </div>
        </Band>
      ))}
      <Cta />
    </>
  );
}
