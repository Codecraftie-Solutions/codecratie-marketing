export type Product = {
  name: string;
  status: "Live" | "In testing" | "Open source" | "Building";
  what: string;
  who: string;
  url: string;
  linkLabel: string;
  /** A second, smaller link, e.g. a hosted edition. */
  more?: { url: string; label: string; note?: string };
  /** One line for the homepage's "Other projects" list. */
  short?: string;
  /** Set for the products the homepage features side by side; the rest go in "Other projects". */
  feature?: {
    visual:
      | { kind: "reels"; items: { src: string; alt: string; video?: string }[] }
      | { kind: "shot"; src: string; alt: string };
    /** Slug of the matching case study on /work, if there is one. */
    caseStudy?: string;
  };
};

/** Products Code-Craftie Solutions builds and runs itself. */
export const products: Product[] = [
  {
    name: "CatalogFlow",
    status: "Live",
    what: "Turns a photo and a price into a short voiced video. It posts the video to your Instagram once you connect it, gets it ready to share to your WhatsApp Status in one tap, and sends buyers to WhatsApp to order or book an inspection.",
    who: "Shops and estate agents who sell from their phone, with or without an online store. Free to start; Pro is ₦15,000 a month.",
    url: "https://catalogflow.codecraftie.com",
    linkLabel: "Open CatalogFlow",
    feature: {
      visual: {
        kind: "reels",
        items: [
          { src: "/work/catalogflow/nka-studio-gallery-poster.jpg", video: "/work/catalogflow/nka-studio-gallery-poster.mp4", alt: "A CatalogFlow video for a fashion label: a two-piece set at ₦38,500, down from ₦45,000" },
          { src: "/work/catalogflow/amara-leather-flash-sale.jpg", video: "/work/catalogflow/amara-leather-flash-sale.mp4", alt: "A CatalogFlow flash-sale video for a leather bag at ₦54,000" },
          { src: "/work/catalogflow/iggy-homes-property-tour.jpg", video: "/work/catalogflow/iggy-homes-property-tour.mp4", alt: "A CatalogFlow Property Tour video for a duplex to let" },
        ],
      },
      caseStudy: "catalogflow",
    },
  },
  {
    name: "ExperimentLab",
    short: "A/B tests and feature flags that say in plain words which version won.",
    status: "Live",
    what: "A/B tests and feature flags that say in plain words which version won, and check every variant against Google's page-speed budgets before you ship it.",
    who: "Product teams who test changes to their site or app and want an answer they can act on. Free to start; Team is $29 a month, or self-host the open-source edition.",
    url: "https://experimentlab.codecraftie.com",
    linkLabel: "Open ExperimentLab",
  },
  {
    name: "Pocket Money Coach",
    short: "A money app for UK parents on tight budgets, in testing on Android.",
    status: "In testing",
    what: "A money app for parents on tight budgets. It shows what they can spend until payday, finds support they may be owed, and explains bills and letters from a photo, in plain English.",
    who: "Parents in the UK. No account or bank login, and everything is stored encrypted on the phone. In a closed test on Google Play before its public launch.",
    url: "https://pocketmoneycoach.codecraftie.com",
    linkLabel: "Visit Pocket Money Coach",
  },
  {
    name: "Shaida",
    short: "Nightly restore tests that prove your server backups actually work.",
    status: "Open source",
    what: "Restores your server backups every night and checks that every table came back, so you know a backup works before you need it. Copies are encrypted and kept in your own storage, readable only by you. It checks the backups of our own products.",
    who: "Agencies and teams running apps in Docker on their own servers. Run the agent yourself for free, or we set it up and send you and each client a monthly report with your logo.",
    url: "https://shaida.codecraftie.com",
    linkLabel: "Visit Shaida",
    more: { url: "https://github.com/ignatius22/atlas", label: "Source on GitHub", note: "Apache 2.0" },
    feature: {
      visual: {
        kind: "shot",
        src: "/work/shaida/restore-register.jpg",
        alt: "The Shaida home page: a backup is only real once it has been restored, above an example month of nightly restore results",
      },
      caseStudy: "shaida",
    },
  },
];
