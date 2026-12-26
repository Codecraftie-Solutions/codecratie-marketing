import { site } from "@/lib/constants/site";
import { pageMetadata } from "@/lib/utils/metadata";
import { Stage } from "@/components/home/Stage";
import { Academy, Clients, Cta, ProductsStrip } from "@/components/home/Sections";
import { Chapters, FounderScene, MoreWork, Numbers, WhatWeDo } from "@/components/home/Scenes";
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
        note="// what we have shipped"
        text="Every project starts with a business problem. Here are some we have solved, for clients and for ourselves."
      />
      <Chapters />
      <MoreWork />
      <WhatWeDo />
      <Numbers />
      <ProductsStrip />
      <FounderScene />
      <Academy />
      <Cta />
    </>
  );
}
