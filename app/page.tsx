import { site } from "@/lib/constants/site";
import { pageMetadata } from "@/lib/utils/metadata";
import { Hero } from "@/components/home/Hero";
import { Academy, Clients, Cta, Founder, Process, ProductsStrip, SelectedWork, Services } from "@/components/home/Sections";

export const metadata = pageMetadata({
  title: `Software Design, Development and Consulting in Lagos | ${site.name}`,
  description: site.description,
  path: "/",
  absolute: true,
});

export default function Home() {
  return (
    <>
      <Hero />
      <Clients />
      <SelectedWork />
      <Services />
      <Process />
      <ProductsStrip />
      <Founder />
      <Academy />
      <Cta />
    </>
  );
}
