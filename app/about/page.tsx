import { pageMetadata } from "@/lib/utils/metadata";
import { site } from "@/lib/constants/site";
import { studio } from "@/lib/data/content";
import { PageHead } from "@/components/layout/PageHead";
import { PetrolCta } from "@/components/home/Petrol";

export const metadata = pageMetadata({
  title: "About",
  description: "Code-Craftie Solutions (CodeCraftie) is a registered software studio in Lagos. We build business software, run CatalogFlow, and teach through Code-Craftie Academy.",
  path: "/about",
});

export default function Page() {
  const a = site.address;
  return (
    <>
      <PageHead
        note={["Software studio", "Lagos, Nigeria", site.registration]}
        title={<>About <span className="nowrap">Code-Craftie</span> Solutions</>}
        lede="We are a small software studio in Lagos. We build software for businesses, run products of our own, and train the next engineers through CodeCraftie Academy."
        stickers={[
          { src: "/work/sunivera/home-hero.jpg", label: "Sunivera", href: "/work#sunivera", fit: "left top" },
          { src: "/work/wdni/hero.jpg", label: "WDNI Mobility", href: "/work#wdni", fit: "30% top" },
        ]}
      />

      <section className="ph-section" aria-labelledby="co-h" data-tone="light">
        <div className="wrap ph-bento">
          <article className="ph-tile ph-tile-lime" data-reveal="rise">
            <span className="ph-tile-n" aria-hidden="true">
              01
            </span>
            <h2 id="co-h">CodeCraftie, the company</h2>
            <p>
              CodeCraftie is the brand name used by {site.legalName}, a software studio registered in Nigeria as{" "}
              {site.registration}. We design, build and look after websites, web and mobile apps and business systems from
              Lagos, and advise teams on technology.
            </p>
          </article>
          <article className="ph-tile ph-tile-line" data-reveal="rise" style={{ "--d": "100ms" } as React.CSSProperties}>
            <span className="ph-tile-n" aria-hidden="true">
              02
            </span>
            <h2>Where to find us</h2>
            <p>
              Our official company website is <a href={site.url}>www.codecraftie.com</a>.{" "}
              <a href={site.academyUrl}>Code-Craftie Academy</a> is our training arm.{" "}
              <a href="https://catalogflow.codecraftie.com/">CatalogFlow</a> is our product for creating videos from product
              catalogs.
            </p>
          </article>
        </div>
      </section>

      <section className="ph-band" aria-labelledby="studio-h" data-tone="petrol">
        <div className="wrap ab-studio" data-reveal="rise">
          <p className="ph-kicker ph-kicker-lime" id="studio-h">
            Who you work with
          </p>
          <p className="ab-studio-text">{studio.text}</p>
        </div>
      </section>

      <section className="ph-section" aria-labelledby="details-h" data-tone="light">
        <div className="wrap">
          <div className="ph-head">
            <span className="ph-count" aria-hidden="true">
              03
            </span>
            <h2 id="details-h">Company details</h2>
          </div>
          <dl className="ab-details" data-reveal="rise">
            <div>
              <dt>Registered name</dt>
              <dd>{site.legalName}</dd>
            </div>
            <div>
              <dt>Registration</dt>
              <dd>Business name registered with the Corporate Affairs Commission, Nigeria, {site.registration}</dd>
            </div>
            <div>
              <dt>Address</dt>
              <dd>
                {a.street}, {a.locality}, {a.region}, {a.country}
              </dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
              </dd>
            </div>
            <div>
              <dt>WhatsApp</dt>
              <dd>
                <a href={site.whatsapp.url} rel="noopener">
                  {site.whatsapp.display}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <PetrolCta />
    </>
  );
}
