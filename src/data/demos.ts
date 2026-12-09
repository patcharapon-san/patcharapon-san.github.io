export interface DemoItem {
  title: string;
  slug: string;
  summary: string;
  technologies: string[];
  status?: "beta" | "stable" | "wip";
  /** Short name for cards on /demos and Home. */
  name: string;
  /** One-paragraph description for the /demos card. */
  card: string;
  tags: string[];
  /** Static preview rows shown before the demo is opened (sample labels, no real data). */
  preview: { label: string; value: string }[];
}

export const demos: DemoItem[] = [
  {
    title: "Social Commerce Funnel Demo",
    slug: "ecommerce",
    name: "Social commerce funnel",
    card: "Replay a trading day where post comments turn into orders, then switch between Owner, Marketing, Warehouse and Support to see the same data scoped by role, including the 24-hour messaging window.",
    tags: ["Role-based views", "Comment → order"],
    preview: [{ label: "Comments today", value: "sample" }, { label: "Orders created", value: "sample" }, { label: "View as", value: "Owner ▾" }],
    summary: "Replay a trading day where post comments convert into orders, then switch between Owner, Marketing, Warehouse, and Support to see the same data scoped by role - including the 24h messaging window that decides which leads are still reachable.",
    technologies: ["Facebook Graph API", "Laravel", ".NET", "Next.js", "TypeScript", "RBAC"],
    status: "beta",
  },
  {
    title: "AI Agent Workflow Demo",
    slug: "agentic",
    name: "AI agent workflow",
    card: "Step through a coding task handled by a team of AI agents: a planner, parallel workers and a review gate, including the reject-and-retry loop. A scripted simulation.",
    tags: ["AI agents", "Review gate", "Retry loop"],
    preview: [{ label: "Plan", value: "done" }, { label: "Workers ×3", value: "running" }, { label: "Review gate", value: "waiting" }],
    summary: "Step through a coding task handled by a team of AI agents: a planner splits the work, parallel agents explore, implement and test, and a review gate rejects weak work and sends it back for a retry. A scripted simulation with sample data.",
    technologies: ["Next.js", "React", "TypeScript", "SVG", "MUI"],
    status: "beta",
  },
  {
    title: "Monitoring Dashboard Demo",
    slug: "dashboard",
    name: "Monitoring dashboard",
    card: "Near-real-time monitoring of users, events, batches and APIs, with KPIs, small charts and an activity table. Mock data.",
    tags: ["KPIs", "Activity table"],
    preview: [{ label: "Active users", value: "sample" }, { label: "Batches", value: "sample" }, { label: "API errors", value: "sample" }],
    summary: "Realtime-ish monitoring of users, events, batches and APIs with KPIs, mini charts and an activity table (mock data).",
    technologies: ["Next.js", "React", "MUI", "TypeScript"],
    status: "beta",
  },
  {
    title: "ETL Orchestration Demo",
    slug: "etl",
    name: "ETL pipeline run",
    card: "Replay one overnight Azure Data Factory run: a late source, an alert to on-call, a step that fails on throttling and recovers on retry, and the dataset still published on time.",
    tags: ["Azure Data Factory", "Retries & alerts"],
    preview: [{ label: "Wait for sources", value: "ready" }, { label: "Transform", value: "retry 1 ✓" }, { label: "Publish", value: "on time" }],
    summary: "Replay one overnight Azure Data Factory run end to end - a late upstream source, an alert to on-call, a transform that fails on a 429 and recovers on retry, and the dataset still published ahead of SLA.",
    technologies: [
      "Azure Data Factory",
      "Azure Functions",
      "Azure Storage (Blob)",
      "Azure SQL Database",
      "Azure Key Vault",
      "Azure Application Insights",
      "Azure Monitor Alerts",
      "Logic Apps / Email Notifications"],
    status: "beta",
  },
];
