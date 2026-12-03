export const site = {
  name: "Code-Craftie Solutions",
  /** Exactly as registered with the Corporate Affairs Commission. */
  legalName: "Code-Craftie Solutions",
  registration: "BN 8701900",
  address: { street: "No 35 Onilewura Street", locality: "Ikotun", region: "Lagos", country: "Nigeria" },
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.codecraftie.com").replace(/\/+$/, ""),
  tagline: "We build the software your business runs on.",
  description:
    "Code-Craftie Solutions is a software studio in Lagos. We design, build and look after websites, web and mobile apps and business systems, and advise teams on technology.",
  academyUrl: "https://academy.codecraftie.com/",
  /** null until supplied via env. UI hides anything that depends on it. */
  careerLaunchUrl: process.env.NEXT_PUBLIC_CAREER_LAUNCH_URL || null,
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "support@codecraftie.com",
  /** WhatsApp only: not published as a phone line. */
  whatsapp: {
    display: "+234 810 727 8841",
    url: `https://wa.me/2348107278841?text=${encodeURIComponent("Hello Code-Craftie, I'd like to talk about a project.")}`,
  },
  /** Only add profiles that exist. */
  social: [
    { network: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/company/codecraftie-solutions" },
    { network: "instagram", label: "Instagram", url: "https://www.instagram.com/codecraftiehq/" },
    // { network: "facebook", label: "Facebook", url: "https://www.facebook.com/…" },
  ] as { network: "linkedin" | "instagram" | "facebook"; label: string; url: string }[],
};
