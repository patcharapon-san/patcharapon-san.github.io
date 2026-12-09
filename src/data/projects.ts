/**
 * Projects for Home, Work and case studies.
 * Anonymised: industry + market only. Every number here comes from the owner.
 * `[ ... ]` values are placeholders the owner still has to supply.
 */
import type { Industry } from "./site";

export type DeliveryStep = "requirements" | "design" | "build" | "devops" | "audit" | "consulting";

export const DELIVERY_STEPS: DeliveryStep[] = ["requirements", "design", "build", "devops", "audit", "consulting"];

export const STEP_LABEL: Record<DeliveryStep, string> = {
  requirements: "Requirements",
  design: "Design",
  build: "Build",
  devops: "DevOps",
  audit: "Audit",
  consulting: "Consulting",
};

export interface CaseStudy {
  market: string;
  summary: string;
  problemTitle: string;
  problemIntro: string;
  problems: string[];
  builtTitle: string;
  built: string;
  /** Pipeline nodes for the diagram; `key` nodes are highlighted. */
  flow: { title: string; text: string; key?: boolean }[];
  flowNote: string;
  resultTitle: string;
  results: string[];
  feedback?: string;
  highlights: { value: string; label: string }[];
  stack: string[];
  demoHref?: string;
}

export interface Project {
  slug: string;
  industry: Industry;
  past?: boolean;
  meta: string;
  title: string;
  summary: string;
  stats: { value: string; label: string }[];
  /** Empty = steps not listed yet; the card shows "Delivered · in production". */
  steps: DeliveryStep[];
  /** Simple top-to-bottom diagram for the card; index of the highlighted node. */
  diagram?: { nodes: string[]; key: number; label: string };
  featured?: boolean;
  caseStudy?: CaseStudy;
}

const ALL_STEPS: DeliveryStep[] = ["requirements", "design", "build", "devops", "audit", "consulting"];

export const projects: Project[] = [
  {
    slug: "social-commerce-inbox",
    industry: "Beauty retail",
    meta: "Beauty & retail brand group · Thailand",
    title: "Social-commerce inbox & order automation",
    summary: "Chats from Facebook, TikTok Shop and LINE in one inbox. Comments on posts and Lives turn into orders automatically.",
    stats: [
      { value: "600+", label: "automated tests and scenarios" },
      { value: "3", label: "platforms in one inbox" },
    ],
    steps: ALL_STEPS,
    diagram: {
      nodes: ["Facebook · TikTok Shop · LINE", "One inbox", "Orders from comments"],
      key: 1,
      label: "Facebook, TikTok Shop and LINE feed one inbox, which turns comments into orders",
    },
    caseStudy: {
      market: "Thailand",
      summary:
        "A year of work for one beauty & retail brand group: chats from every channel in one inbox, comments that become orders, and a release process with tests and approval.",
      problemTitle: "Orders arrive as comments, on many channels",
      problemIntro: "Customers order by commenting on posts and Lives and by chatting on several platforms. The team handled each channel on its own.",
      problems: [
        "Admins switched between Facebook, TikTok Shop and LINE to answer the same customers",
        "Orders were copied by hand from comments into the back office",
        "Customers who only commented often never got an order confirmation",
        "Large broadcasts held up order summaries in the sending queue",
        "Releases were manual updates on the server, with no tests in the way",
      ],
      builtTitle: "One inbox, with comments turned into orders",
      built:
        "Facebook Messenger and TikTok Shop chats joined the existing LINE inbox, with customer profiles and live updates. Post and Live comments are read for product codes, quantities and variants, and orders are created in the back office. Replies go out on the post and by direct message within each platform's messaging rules, through a queue that sends order summaries first.",
      flow: [
        { title: "Facebook · TikTok Shop · LINE", text: "Chats, post comments and Live comments" },
        { title: "One inbox", text: "Every channel side by side, with customer profiles", key: true },
        { title: "Comment → order", text: "Code, quantity and variant detected", key: true },
        { title: "Sending queue", text: "Order summaries first, retries, no double sends" },
        { title: "Back office", text: "Orders created, replies sent on the post and by message" },
      ],
      flowNote:
        "Platform access was part of the job: Meta App Review, the TikTok Shop customer service API and webhook setup, and a signed relay so a second system can receive TikTok chat events.",
      resultTitle: "Every channel answered from one place",
      results: [
        "Admins reply to Facebook, TikTok Shop and LINE buyers, text and images, from one inbox",
        "Customers who only comment now get their order summary",
        "Order summaries no longer wait behind large broadcasts",
        "Releases go through a CI pipeline with tests and a manual approval step",
      ],
      highlights: [
        { value: "3", label: "platforms in one inbox" },
        { value: "600+", label: "automated tests and scenarios" },
        { value: "First", label: "order summaries jump ahead of broadcasts in the queue" },
      ],
      stack: [
        "PHP 8.3",
        "Laravel 12",
        "MySQL 8",
        "Meta Graph API",
        "TikTok Shop Open API",
        "LINE Messaging API",
        "Pusher",
        "Pest",
        "GitLab CI/CD",
      ],
      demoHref: "/demos/ecommerce",
    },
    featured: true,
  },
  {
    slug: "ecommerce-affiliate-platform",
    industry: "D2C retail",
    meta: "D2C retail · Thailand",
    title: "E-commerce & affiliate platform",
    summary: "Storefront, checkout and an affiliate engine alongside an existing back office. Orders are matched to affiliates and commissions calculated and reported automatically, ready for an admin to pay out.",
    stats: [
      { value: "0", label: "manual steps from sale to payout-ready commission" },
      { value: "4", label: "admin tasks left: approve affiliates, check bank details, set rates, send payouts" },
    ],
    steps: ALL_STEPS,
    diagram: {
      nodes: ["Storefront & checkout", "Affiliate engine", "Existing back office"],
      key: 1,
      label: "Storefront and checkout connect to an affiliate engine, which works with the existing back office",
    },
    caseStudy: {
      market: "Thailand",
      summary:
        "A storefront, checkout and affiliate engine for a D2C brand, built alongside the back office it already used and delivered in phases with client sign-off.",
      problemTitle: "An old back office and no way to grow through referrers",
      problemIntro: "The brand sold through an older back-office system that had to stay.",
      problems: [
        "No modern storefront and no online checkout",
        "No affiliate or referral programme, so no way to sell through referrers",
        "No marketing tracking to see what brought in sales",
        "Any new system had to send orders back to the existing back office",
      ],
      builtTitle: "Storefront, checkout and an affiliate engine that talk to the old system",
      built:
        "A web storefront with card, instalment, bank-transfer and cash-on-delivery payments sends every order back to the existing back office. An affiliate engine matches each order to its referrer and works out commission, with a dashboard for affiliates. A group-buying feature lowers the price as more people join a bill.",
      flow: [
        { title: "Storefront & checkout", text: "Card, instalments, bank slip, cash on delivery" },
        { title: "Affiliate engine", text: "Last-click attribution, commission worked out automatically", key: true },
        { title: "Background jobs", text: "Sync with the back office, reports", key: true },
        { title: "Existing back office", text: "Orders land where the team already works" },
        { title: "Dashboards", text: "Affiliates see their sales, admins approve payouts" },
      ],
      flowNote:
        "Delivered in phases. Each phase had a written scope, UAT runbooks and test rounds, and the client signed off before the next one started.",
      resultTitle: "Sales through referrers, with commissions ready to pay",
      results: [
        "Orders are matched to affiliates and commissions calculated with no manual steps",
        "Admins only approve affiliates, check bank details, set rates and send payouts",
        "Marketing tracking with GA4, Meta Pixel and UTM capture",
        "Releases through merge requests, with SQL migrations and rollback scripts",
      ],
      highlights: [
        { value: "0", label: "manual steps from sale to payout-ready commission" },
        { value: "4", label: "admin tasks left: approve affiliates, check bank details, set rates, send payouts" },
        { value: "Signed off", label: "by the client phase by phase, after UAT" },
      ],
      stack: [
        "Next.js 15",
        "React 19",
        "TypeScript",
        ".NET 10 Web API",
        "EF Core",
        "PostgreSQL",
        "Omise",
        "GA4",
        "GitLab",
      ],
    },
    featured: true,
  },
  {
    slug: "headless-shopify-storefront",
    industry: "Food & beverage",
    meta: "Food & beverage startup · Australia",
    title: "Headless Shopify storefront",
    summary: "A fast custom storefront on Shopify with no separate backend to run or maintain.",
    stats: [
      { value: "98/100", label: "Google Lighthouse score at handover (desktop)" },
      { value: "~1 min", label: "from Shopify change to live site" },
      { value: "No developer", label: "needed to update products and content" },
    ],
    steps: ["requirements", "design", "build", "devops", "consulting"],
    diagram: {
      nodes: ["Shopify", "Custom storefront build", "Live site"],
      key: 1,
      label: "A change in Shopify triggers a build of the custom storefront, then the live site updates",
    },
    caseStudy: {
      market: "Australia",
      summary:
        "A fast custom storefront for a food & beverage startup, using Shopify for products and checkout and no separate backend to run.",
      problemTitle: "Its own look, Shopify underneath, nothing extra to maintain",
      problemIntro: "A young brand wanted a storefront that matched its design, without paying for or looking after its own servers.",
      problems: [
        "The site had to follow the brand's own design, not a Shopify theme",
        "Product and stock changes in Shopify had to show on the site by themselves",
        "Newsletter sign-ups, restock requests and contact messages without a separate backend",
        "Low running cost and no developer needed for day-to-day updates",
      ],
      builtTitle: "A headless storefront that rebuilds itself from Shopify",
      built:
        "The storefront reads products from the Shopify Storefront API and uses Shopify's own checkout. A Shopify webhook refreshes the affected pages when anything changes. Forms save to Shopify customers or send email, so there is no database to run. Staging and production deploy through CI/CD.",
      flow: [
        { title: "Shopify", text: "Products, stock, customers and checkout" },
        { title: "Webhook", text: "Fires when a product or stock changes", key: true },
        { title: "Custom storefront", text: "Next.js on Cloudflare Workers, cached at the edge", key: true },
        { title: "Live site", text: "Updated within about a minute" },
      ],
      flowNote:
        "Requirements, architecture, the Shopify setup and advice on running costs were part of the work. The visual design came from the client's own design team.",
      resultTitle: "A fast site the brand updates itself",
      results: [
        "Scored 98/100 on Google Lighthouse (desktop) at handover",
        "Changes in Shopify show on the site within about a minute",
        "No developer needed to update products and content",
        "Separate staging and production, with tests and alerts",
      ],
      highlights: [
        { value: "98/100", label: "Google Lighthouse score at handover (desktop)" },
        { value: "~1 min", label: "from Shopify change to live site" },
        { value: "No developer", label: "needed to update products and content" },
      ],
      stack: [
        "Next.js",
        "React 19",
        "TypeScript",
        "Shopify Storefront API",
        "Cloudflare Workers",
        "Cloudflare R2",
        "Resend",
        "GitHub Actions",
        "Playwright",
      ],
    },
    featured: true,
  },
  {
    slug: "etl-orchestration",
    industry: "Oil & Gas",
    meta: "Oil & Gas · Thailand",
    title: "Enterprise ETL orchestration on Azure",
    summary: "Data from several upstream systems consolidated into one analytics-ready store, with alerts and traceable logs.",
    stats: [
      { value: "~80%", label: "less manual reconciliation" },
      { value: "99.5%", label: "on-time dataset availability" },
    ],
    steps: ["requirements", "build"],
    caseStudy: {
      market: "Thailand",
      summary:
        "Data from several operational and analytics systems, consolidated into one clean, analytics-ready store with predictable timing, alerts and traceable logs.",
      problemTitle: "Many sources, one deadline",
      problemIntro: "The business needed one consolidated dataset before business hours, with little manual work.",
      problems: [
        "Each upstream system is ready at a different time, with varying quality",
        "Temporary API errors and throttling from some sources",
        "Schemas drift, and optional fields differ per source",
        "Failures had to point to the exact stage and source",
      ],
      builtTitle: "A pipeline that waits for each source, then checks and publishes",
      built:
        "Data Factory pipelines start a step only when its sources are marked ready. Raw data lands in controlled zones, Azure Functions validate, enrich and normalise it, and secrets stay in Key Vault.",
      flow: [
        { title: "Upstream sources", text: "Telemetry, asset metrics, event history, model outputs, lake zones" },
        { title: "Data Factory", text: "Starts each step when its sources are ready", key: true },
        { title: "Azure Functions", text: "Validate, enrich, normalise", key: true },
        { title: "Blob Storage + Azure SQL", text: "Curated, published dataset" },
        { title: "BI & apps", text: "Reports ready before business hours" },
      ],
      flowNote:
        "Application Insights and Azure Monitor alerts send an email with the pipeline, stage, source, error type and runbook link.",
      resultTitle: "Reports on time, fewer escalations",
      results: [
        "Manual reconciliation down by about 80%",
        "Consolidated dataset on time 99.5% of the time",
        "Run metrics, error traces and audit-ready activity logs",
        "Lower processing cost through batching and event-driven triggers",
      ],
      feedback:
        "Stakeholders reported faster report availability and fewer escalations. Operations could see exactly which stage and source caused an issue.",
      highlights: [
        { value: "~80%", label: "less manual reconciliation" },
        { value: "99.5%", label: "on-time availability of the consolidated dataset" },
        { value: "Faster", label: "incident response, thanks to early alerts and clear logs" },
      ],
      stack: [
        "Azure Data Factory",
        "Azure Functions",
        "Azure Blob Storage",
        "Azure SQL Database",
        "Azure Key Vault",
        "Application Insights",
        "Azure Monitor Alerts",
        "Logic Apps",
      ],
      demoHref: "/demos/etl",
    },
  },
  {
    slug: "visa-processing",
    industry: "Government visa processing",
    past: true,
    meta: "Government · visa processing",
    title: "Electronic visa processing system",
    summary: "Secure, compliant visa workflows with role-based access and audit.",
    stats: [{ value: "10,000+", label: "applications at peak time" }],
    steps: ["build"],
  },
  {
    slug: "production-tracking",
    industry: "Manufacturing",
    past: true,
    meta: "Manufacturing",
    title: "Production tracking & inventory",
    summary: "Production tracking, equipment management and legacy system modernisation.",
    stats: [],
    steps: ["requirements", "design", "build"],
  },
  {
    slug: "recruitment-systems",
    industry: "HR",
    past: true,
    meta: "HR technology",
    title: "Recruitment & employee management",
    summary: "Recruitment systems and employee management.",
    stats: [],
    steps: ["requirements", "design", "build"],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const caseStudyProjects = projects.filter((p) => p.caseStudy);
