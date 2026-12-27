import { pageMetadata } from "@/lib/utils/metadata";
import { caseStudies } from "@/lib/data/work";
import { CaseStudy } from "@/components/work/CaseStudy";
import { PageHead } from "@/components/layout/PageHead";
import { PetrolCta } from "@/components/home/Petrol";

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
        stickers={[
          { src: "/work/catalogflow/amara-leather-flash-sale.jpg", label: "CatalogFlow", href: "#catalogflow" },
          { src: "/work/wdni/hero.jpg", label: "WDNI Mobility", href: "#wdni", fit: "30% top" },
        ]}
      />
      <section className="cs-list" aria-label="Case studies">
        <div className="wrap">
          {caseStudies.map((s, i) => (
            <CaseStudy key={s.slug} study={s} n={i} />
          ))}
        </div>
      </section>
      <PetrolCta />
    </>
  );
}
