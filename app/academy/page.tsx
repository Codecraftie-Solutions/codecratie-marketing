import { pageMetadata } from "@/lib/utils/metadata";
import { site } from "@/lib/constants/site";
import { academy } from "@/lib/data/content";
import { PageHead } from "@/components/layout/PageHead";
import { Numbers } from "@/components/home/Scenes";

export const metadata = pageMetadata({
  title: "Academy",
  description: "CodeCraftie Academy is the training arm of Code-Craftie Solutions. It runs on its own website.",
  path: "/academy",
});

export default function Page() {
  return (
    <>
      <PageHead note={["CodeCraftie Academy", "Our training arm", "Beginners welcome"]} title={academy.title} lede={academy.text}>
        <div className="actions">
          <a className="btn btn-primary" href={site.academyUrl} rel="noopener">
            {academy.cta}
          </a>
        </div>
      </PageHead>
      <Numbers
        note="// the programme"
        facts={[
          { value: 8, unit: "weeks", text: "of Software Engineering and AI Foundations, from complete beginner to first real projects" },
          { value: 2, unit: "a week", text: "live sessions, with Career Launch and 1:1 Pro adding portfolio reviews and interview preparation" },
        ]}
      />
    </>
  );
}
