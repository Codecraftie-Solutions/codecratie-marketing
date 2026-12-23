import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/constants/site";
import { academy, cta, founder, process, serviceGroups } from "@/lib/data/content";
import { caseStudies } from "@/lib/data/work";
import { products } from "@/lib/data/products";
import { CaseStudy } from "@/components/work/CaseStudy";
import { Mark } from "@/components/brand/Logo";
import { ReelVideo } from "@/components/home/ReelVideo";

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

export function SelectedWork() {
  const [lead, ...rest] = caseStudies;
  return (
    <section className="section" aria-labelledby="work-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="work-h">Work we have shipped</h2>
          <Link className="text-link" href="/work">
            All case studies
          </Link>
        </div>
        <div className="cases">
          {lead && <CaseStudy study={lead} />}
        </div>
        <ul className="case-cards">
          {rest.map((s) => (
            <li key={s.slug}>
              <Link href={`/work#${s.slug}`} className="case-card">
                <div className="shot" data-reveal="wipe" data-vt style={{ viewTransitionName: `case-${s.slug}` }}>
                  {s.media.kind === "image" && (
                    <Image src={s.media.src} alt={s.media.alt} fill sizes="(max-width: 800px) 100vw, 380px" />
                  )}
                </div>
                <p className="case-meta">
                  {s.client} <span aria-hidden="true">/</span> {s.kind}
                </p>
                <h3>{s.name}</h3>
                <p className="muted">{s.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section className="section" id="services" aria-labelledby="services-h">
      <div className="wrap split">
        <div className="split-head">
          <h2 id="services-h">What we do</h2>
          <p className="lede">
            Most of our clients arrive with a problem, not a specification. We work out what to build, build it, and
            keep it running.
          </p>
          <div className="services-mark" data-reveal="mark">
            <Mark size={240} />
          </div>
        </div>
        <div className="service-groups">
          {serviceGroups.map((g) => (
            <div key={g.title} className="service-group">
              <div className="service-group-head">
                <h3>{g.title}</h3>
                <p>{g.intro}</p>
              </div>
              <ul className="service-list">
                {g.items.map((s) => (
                  <li key={s.id} id={s.id}>
                    <h4>{s.title}</h4>
                    <p>{s.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section className="section band" aria-labelledby="process-h">
      <div className="wrap">
        <h2 id="process-h">How a project runs</h2>
        <ol className="steps" data-reveal="steps">
          {process.map((p, i) => (
            <li key={p.title} data-reveal="step">
              <span className="step-n" aria-hidden="true">
                {i + 1}
              </span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <p className="step-get">{p.get}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function ProductsStrip() {
  const featured = products.filter((p) => p.feature);
  const others = products.filter((p) => !p.feature);
  return (
    <section className="section" aria-labelledby="products-h">
      <div className="wrap">
        <div className="products-head">
          <h2 id="products-h">We run our own products too</h2>
          <p className="lede">
            Building and operating our own software keeps us honest about what it takes to keep something working for
            real customers.
          </p>
        </div>
        <div className="product-features">
          {featured.map((p) => {
            const v = p.feature!.visual;
            return (
              <article className="product-feature" key={p.name}>
                {v.kind === "reels" ? (
                  <div className="reels" data-reveal="wipe">
                    {v.items.map((r) => (
                      <div className="reel" key={r.src}>
                        <Image src={r.src} alt={r.alt} fill sizes="(max-width: 820px) 30vw, 170px" />
                        {r.video && <ReelVideo src={r.video} />}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="shot" data-reveal="wipe">
                    <Image src={v.src} alt={v.alt} fill sizes="(max-width: 820px) 100vw, 560px" />
                  </div>
                )}
                <div className="product-feature-text">
                  <div className="product-top">
                    <h3>{p.name}</h3>
                    <span className="status">{p.status}</span>
                  </div>
                  <p className="product-feature-what">{p.what}</p>
                  <p className="muted">{p.who}</p>
                  <div className="product-links">
                    <a className="btn btn-primary" href={p.url} rel="noopener">
                      {p.linkLabel}
                    </a>
                    {p.feature!.caseStudy && (
                      <Link className="text-link" href={`/work#${p.feature!.caseStudy}`}>
                        How we built it
                      </Link>
                    )}
                    {p.more && (
                      <span className="product-more">
                        <a href={p.more.url} rel="noopener">{p.more.label}</a>
                        {p.more.note && <span className="muted"> · {p.more.note}</span>}
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        {others.length > 0 && (
          <div className="other-projects">
            <h3>Other projects</h3>
            <ul>
              {others.map((p) => (
                <li key={p.name}>
                  <div className="product-top">
                    <h4>
                      <a href={p.url} rel="noopener">
                        {p.name}
                      </a>
                    </h4>
                    <span className="status">{p.status}</span>
                  </div>
                  <p>{p.short ?? p.what}</p>
                </li>
              ))}
            </ul>
            <Link className="text-link" href="/products">
              All our products
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

export function Founder() {
  return (
    <section className="section" aria-labelledby="founder-h">
      <div className="wrap founder">
        <div className="founder-photo" data-reveal="pop">
          <Image src={founder.photo} alt={`${founder.name}, ${founder.role}`} fill sizes="(max-width: 600px) 120px, 180px" />
        </div>
        <div>
          <h2 id="founder-h">Who you work with</h2>
          {founder.text.map((t) => (
            <p key={t.slice(0, 20)} className="lede">
              {t}
            </p>
          ))}
          <p className="founder-sign">
            {founder.name}, {founder.role}
          </p>
          <a className="text-link" href={founder.linkedin} rel="noopener">
            Ignatius on LinkedIn
          </a>
        </div>
      </div>
    </section>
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
            Start a project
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
