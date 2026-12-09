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
    featured: true,
  },
  {
    slug: "agency-tracking-websites",
    industry: "Marketing agency",
    meta: "Marketing agency · Thailand & Australia",
    title: "Conversion tracking, custom websites & landing pages",
    summary: "Meta Pixel, GA4 and Google Tag Manager set up so campaigns report real conversions, plus custom websites and campaign landing pages for the agency's clients.",
    stats: [],
    steps: ["requirements", "design", "build"],
    diagram: {
      nodes: ["Website & landing pages", "Google Tag Manager", "Meta Pixel · GA4"],
      key: 1,
      label: "Visits on the websites and landing pages go through Google Tag Manager to Meta Pixel and GA4",
    },
  },
  {
    slug: "integration-consulting-poc",
    industry: "Consulting",
    meta: "Consulting client · Thailand",
    title: "Integration consulting & proof of concept",
    summary: "Advice, architecture, development guidelines and API specs for connecting the client's system to social media platforms and a payment gateway, plus working POC features handed over for the client's team to build out.",
    stats: [],
    steps: ["design", "build", "consulting"],
    diagram: {
      nodes: ["Architecture & guidelines", "API specs", "Working POC → client team"],
      key: 2,
      label: "Architecture and guidelines lead to API specs, then a working proof of concept handed to the client's team",
    },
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
