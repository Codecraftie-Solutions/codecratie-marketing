import { site } from "@/lib/constants/site";
import { pageMetadata } from "@/lib/utils/metadata";
import { PetrolClients, PetrolCta, PetrolFeature, PetrolHero, PetrolMarquee, PetrolServices, PetrolWork } from "@/components/home/Petrol";

export const metadata = pageMetadata({
  title: `Software Design, Development and Consulting in Lagos | ${site.name}`,
  description: site.description,
  path: "/",
  absolute: true,
});

export default function Home() {
  return (
    <>
      <PetrolHero />
      <PetrolClients />
      <PetrolServices />
      <PetrolMarquee />
      <PetrolFeature />
      <PetrolWork />
      <PetrolCta />
    </>
  );
}
