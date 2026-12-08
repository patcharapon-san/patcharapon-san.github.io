/**
 * Site-wide content: navigation, delivery steps, industries and services.
 * Pages read from here; no copy lives inside page files.
 */

export const SITE_NAME = "Patcharapon Sangsatra";

export const navLinks = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Demos", href: "/demos" },
  { label: "About", href: "/about" },
];

export const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/patcharaponsan/" },
  { label: "GitHub", href: "https://github.com/patcharapon-san" },
];

/** The 5-step delivery flow on Home and Services. `href` points to proof. */
export const deliverySteps = [
  { title: "Requirements & consulting", text: "Find the real problem, write the scope and plan.", href: "/work?step=requirements" },
  { title: "Design & architecture", text: "Pick what fits your budget, scale and team.", href: "/work?step=design" },
  { title: "Build", text: "Web, back end, integrations, data and automation.", href: "/work?step=build" },
  { title: "Deploy & DevOps", text: "CI/CD, staging, runbooks. Shipped and kept running.", href: "/work?step=devops" },
  { title: "Audit & improve", text: "Tests, monitoring, reviews and fixes.", href: "/work?step=audit" },
];

/** Current industries: Home grid and Work filter. */
export const currentIndustries = ["Consulting", "Oil & Gas", "Beauty retail", "D2C retail", "Food & beverage", "Marketing agency"] as const;

/** Past industries (projects ended, support finished): Home grid, Work list and About. */
export const pastIndustries = ["Manufacturing", "HR", "Government visa processing"] as const;

export type Industry = (typeof currentIndustries)[number] | (typeof pastIndustries)[number];

export const services = [
  {
    title: "Social-commerce & chat automation",
    short: "Facebook, TikTok Shop, LINE: one inbox, orders from comments.",
    text: "Facebook, TikTok Shop and LINE in one inbox. Comments on posts and Lives turn into orders.",
    stack: ["Facebook Graph API", "TikTok Shop", "LINE", ".NET", "Laravel"],
    gets: ["One inbox for every chat channel", "Orders created from post and Live comments", "Views scoped by role: owner, marketing, warehouse, support"],
    proof: { label: "See the social commerce case study", href: "/work/social-commerce-inbox" },
    demo: { label: "Try the live demo", href: "/demos/ecommerce" },
  },
  {
    title: "E-commerce builds",
    short: "Custom platforms or headless Shopify.",
    text: "Custom platforms, or headless Shopify when you want a fast storefront with no backend to run.",
    stack: ["Next.js", "Shopify", "Laravel", "PostgreSQL"],
    gets: ["Storefront and checkout", "Headless Shopify with no separate backend", "Affiliate engine that works with your existing back office"],
    proof: { label: "See the e-commerce case study", href: "/work/ecommerce-affiliate-platform" },
  },
  {
    title: "Custom business systems",
    short: "Web apps, reporting and workflow tools on .NET.",
    text: "Web apps, reports and workflow tools built around how your business runs, and made to stay reliable for years.",
    stack: ["C# / .NET", "ASP.NET Web API", "Entity Framework", "SQL"],
    gets: ["Internal web apps and workflow tools", "Reports generated automatically from your data", "Role-based access and audit trails"],
    proof: { label: "See past and current work", href: "/work" },
  },
  {
    title: "Integrations, data pipelines & CI/CD",
    short: "APIs, scheduled data pipelines and automated delivery.",
    text: "Connect your systems, move and combine data on a schedule, and automate how changes reach production.",
    stack: ["Azure Data Factory", "Azure", "GitHub Actions", "GitLab CI", "Azure DevOps", "Docker"],
    gets: ["APIs and third-party integrations", "Scheduled data pipelines with monitoring and alerts", "CI/CD pipelines with automated tests"],
    proof: { label: "See the ETL case study", href: "/work/etl-orchestration" },
  },
  {
    title: "Technical consulting",
    short: "Requirements, scope, architecture and planning.",
    text: "Before you build: find the real problem and a plan that fits your budget, scale and team.",
    gets: ["Clear scope and plan", "Architecture and technology choice", "Review of an existing system or team"],
    proof: { label: "Start with a conversation", href: "/contact" },
  },
];

export const workingPromises = [
  { title: "Hands-on, start to finish", text: "I stay hands-on from planning to release and work openly with your developers, designers and stakeholders." },
  { title: "Tested and documented", text: "Automated tests, CI/CD and runbooks are part of the job, not extras." },
  { title: "Thailand and international", text: "Remote work with clients in Thailand and overseas, across time zones." },
];

export const contactSteps = [
  "You send a short description of the problem.",
  "I reply by email with questions or a time to talk.",
  "We agree the scope and plan before any build starts.",
];
