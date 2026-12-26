import Link from "next/link";
import { site } from "@/lib/constants/site";
import { academy, cta } from "@/lib/data/content";
import { caseStudies } from "@/lib/data/work";
import { Roll } from "@/components/motion/Roll";

/** Client names straight from the case studies, so the list only ever shows real work. */
export function Clients() {
  const clients = caseStudies.filter((s) => s.client !== "Own product");
  if (!clients.length) return null;
  return (
    <div className="clients">
      <div className="wrap clients-inner">
        <p id="clients-label">Built for</p>
        <ul aria-labelledby="clients-label">
          {clients.map((s) => (
            <li key={s.slug}>
              <Link href={`/work#${s.slug}`}>{s.client}</Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}





export function Academy() {
  return (
    <section className="section" aria-labelledby="academy-h">
      <div className="wrap academy">
        <div>
          <h2 id="academy-h">{academy.title}</h2>
          <p className="lede">{academy.text}</p>
        </div>
        <a className="btn btn-secondary" href={site.academyUrl} rel="noopener">
          {academy.cta}
        </a>
      </div>
    </section>
  );
}

export function Cta() {
  return (
    <section className="cta" aria-labelledby="cta-h">
      <div className="wrap cta-inner">
        <div>
          <h2 id="cta-h">{cta.title}</h2>
          <p>{cta.text}</p>
        </div>
        <div className="actions">
          <Link className="btn btn-on-dark" href="/start">
            <Roll>Start a project</Roll>
          </Link>
          <a className="btn btn-ghost-dark" href={site.whatsapp.url} rel="noopener">
            Chat on WhatsApp
          </a>
          <a className="btn btn-ghost-dark" href={`mailto:${site.contactEmail}`}>
            Email us
          </a>
        </div>
      </div>
    </section>
  );
}
