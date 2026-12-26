import { pageMetadata } from "@/lib/utils/metadata";
import { PageHead } from "@/components/layout/PageHead";
import { Cta } from "@/components/home/Sections";
import { ProductReel } from "@/components/home/Scenes";

export const metadata = pageMetadata({
  title: "Products",
  description: "Software Code-Craftie Solutions builds and runs itself: CatalogFlow, ExperimentLab, Pocket Money Coach and Shaida.",
  path: "/products",
});

export default function Page() {
  return (
    <>
      <PageHead
        note={["Products", "Built and run in Lagos", "4 in all"]}
        title="Our products"
        lede="Software we build, run and support ourselves. The same engineering goes into client work."
      />
      <ProductReel heading="Built, hosted and kept running by us" />
      <Cta />
    </>
  );
}
