import { site } from "@/lib/constants/site";

type Network = (typeof site.social)[number]["network"];

/** Outline icons, drawn with currentColor so they follow the theme. */
const icons: Record<Network, React.ReactNode> = {
  linkedin: (
    <>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </>
  ),
  instagram: (
    <>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" />
    </>
  ),
  facebook: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
};

export function SocialLinks() {
  if (!site.social.length) return null;
  return (
    <ul className="social">
      {site.social.map((s) => (
        <li key={s.url}>
          <a href={s.url} rel="noopener" aria-label={`${site.name} on ${s.label}`} title={s.label}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
              {icons[s.network]}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
