import { pageMetadata } from "@/lib/utils/metadata";
import { PageHead } from "@/components/layout/PageHead";
import { PetrolCta } from "@/components/home/Petrol";
import { ProductCards } from "@/components/products/ProductCards";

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
        stickers={[
          { src: "/work/catalogflow/iggy-homes-property-tour.jpg", label: "CatalogFlow", href: "#pc-h" },
          { src: "/work/shaida/restore-register.jpg", label: "Shaida", href: "#pc-h", fit: "left top" },
        ]}
      />
      <ProductCards />
      <PetrolCta />
    </>
  );
}
