/** Every sentence on the site lives here, so it can be edited in one place. */

export const navigation = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/#services" },
  { label: "Products", href: "/products" },
  { label: "Academy", href: "/academy" },
  { label: "About", href: "/about" },
];

export const hero = {
  title: "We build the software your business runs on.",
  sub:
    "Code-Craftie Solutions is a software studio in Lagos. We design, build and look after websites, web and mobile apps and business systems, advise teams on technology, and run products of our own.",
  /** The one-line version under the homepage headline. */
  short: "Websites, web and mobile apps and business systems, built and kept running by the people who wrote them.",
  primary: "Start a project",
  secondary: "See our work",
};

export type Service = { id: string; title: string; text: string };
export type ServiceGroup = { title: string; intro: string; items: Service[] };

/** Grouped so the homepage stays scannable. Titles double as the options on the /start form. */
export const serviceGroups: ServiceGroup[] = [
  {
    title: "Build",
    intro: "New software, from a company website to a subscription product.",
    items: [
      {
        id: "web-apps",
        title: "Web apps and SaaS",
        text: "Customer-facing apps, dashboards and subscription products, with sign-in, roles and Paystack billing built in.",
      },
      {
        id: "mobile-apps",
        title: "Mobile apps",
        text: "iOS and Android apps in React Native, sharing one codebase and one back end with your web app.",
      },
      {
        id: "websites",
        title: "Company and marketing websites",
        text: "Fast, clear websites that explain what your organisation does and turn visitors into enquiries, like the one we built for Sunivera Logistics.",
      },
      {
        id: "ecommerce",
        title: "E-commerce and Shopify",
        text: "Online shops with Paystack checkout, and connections between your Shopify store, your stock and the channels you sell on.",
      },
      {
        id: "back-ends",
        title: "Back ends, APIs and integrations",
        text: "The part your customers never see: data, payments, and connections to Paystack, Shopify, Instagram and the tools you already use.",
      },
      {
        id: "business-systems",
        title: "Business systems and automation",
        text: "Internal tools shaped around how your team actually works, with AI where it saves real time and nowhere else.",
      },
      {
        id: "data-ai",
        title: "Data, reporting and AI features",
        text: "Pipelines that bring your data into one place, reports people actually read, and AI features such as search, summaries and drafting, added only where they save real time.",
      },
    ],
  },
  {
    title: "Fix and improve",
    intro: "Software you already have that is slow, fragile or hard to change.",
    items: [
      {
        id: "fixing",
        title: "Fixing software you already have",
        text: "Slow, fragile or half-finished apps made fast, secure and maintainable, without starting over unless you have to. It usually starts with an audit.",
      },
      {
        id: "testing-audits",
        title: "Testing, QA and code audits",
        text: "Security and performance reviews, code audits and automated tests, so you know where the risks are and changes stop breaking things that used to work.",
      },
    ],
  },
  {
    title: "Advise, design and run",
    intro: "Before the build, around your team, and long after launch day.",
    items: [
      {
        id: "consulting",
        title: "Technical consulting",
        text: "Architecture reviews, technology choices and project scoping for teams that want a considered second opinion, whether or not we end up building it.",
      },
      {
        id: "design",
        title: "Product and interface design",
        text: "User flows, interface design and clickable prototypes, so you can see and try the product before any code is written.",
      },
      {
        id: "hosting",
        title: "Hosting and keeping it running",
        text: "Deployment, monitoring, alerts and encrypted off-site backups, so the software keeps working after launch day.",
      },
      {
        id: "team",
        title: "Work with your team",
        text: "Already have developers? We work alongside them on a defined piece of work, with engineers we have trained, and stay responsible for the result.",
      },
    ],
  },
];

/** A real sequence, so it is numbered. */
export const process = [
  {
    title: "Talk",
    text: "You tell us what you want to happen, in plain language. We ask questions until we understand the business behind the request.",
    get: "A written summary of what we heard.",
  },
  {
    title: "Scope",
    text: "We turn it into a plan: what gets built first, how it fits together, and what it costs.",
    get: "A fixed price for the first phase.",
  },
  {
    title: "Build",
    text: "We build in small working pieces. You can open and use each one on a private link as it lands.",
    get: "Weekly demos you can click through.",
  },
  {
    title: "Launch and run",
    text: "We put it live, watch it, back it up and keep improving it, or hand it to your team with the code and documentation.",
    get: "Code, access and docs that are yours.",
  },
];

/** How a client works with the studio. It speaks as "we": no individual is named on the site. */
export const studio = {
  text: "You work with the engineers writing your software, not an account manager. We build in TypeScript, Node.js, React and PostgreSQL, show you each working piece as it lands, and when a project needs more hands we bring in engineers we have trained and worked with. Either way, we stay responsible for the result.",
};

export const academy = {
  title: "We also teach people to build.",
  text:
    "CodeCraftie Academy is our training arm. Its eight-week Software Engineering and AI Foundations programme takes complete beginners to their first real projects, with live sessions twice a week. Career Launch and 1:1 Pro add portfolio reviews, interview preparation and coaching.",
  cta: "Visit the Academy",
};

export const cta = {
  title: "Tell us what you need built.",
  text: "No technical specification needed. Describe the problem and we'll reply with how we would approach it.",
};
