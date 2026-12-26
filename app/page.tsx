import { site } from "@/lib/constants/site";
import { pageMetadata } from "@/lib/utils/metadata";
import { Stage } from "@/components/home/Stage";
import { Academy, Clients, Cta, Founder, ProductsStrip, SelectedWork, Services } from "@/components/home/Sections";
import { Statement } from "@/components/motion/Statement";

export const metadata = pageMetadata({
  title: `Software Design, Development and Consulting in Lagos | ${site.name}`,
  description: site.description,
  path: "/",
  absolute: true,
});

export default function Home() {
  return (
    <>
      <Stage />
      <Clients />
      <Statement
        note="// what we do"
        text="Most of our clients arrive with a problem, not a specification. We work out what to build, build it, and keep it running."
      />
      <SelectedWork />
      <Services />
      <ProductsStrip />
      <Founder />
      <Academy />
      <Cta />
    </>
  );
}
