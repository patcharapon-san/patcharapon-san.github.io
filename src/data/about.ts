import { currentIndustries, pastIndustries } from "@/data/site";
/** About page content. Facts come from the owner's previous About and Skills pages. */

export const aboutIntro = {
  name: "Patcharapon Sangsatra",
  lead: "I’m Patcharapon, a developer and technical consultant from Thailand, building software since 2016.",
  /** Short "about me" paragraphs under the lead. Facts confirmed by the owner on 2026-12-07. */
  bio: [
    "I began as a front-end and back-end developer, then worked as a solutions architect, a senior software developer and a senior analyst. Along the way I built a warehouse management app, a high-volume email service and payment integrations with third-party systems. Today I’m a Specialist at my current company, working as part of a team every day.",
    "My work spans enterprise .NET systems for oil & gas, government and manufacturing, where software has to be reliable, auditable and kept running for years. Closer to the business, I’ve built social-commerce automation for retail brands, e-commerce and affiliate platforms, and cloud data pipelines that deliver reports before the working day starts.",
    "Alongside my role, I take on freelance projects for clients in Thailand and overseas, in English or Thai: from first requirements to production, or just the part your team needs.",
  ],
  quote: "I care about what happens after launch: that the system keeps running and your team can use it.",
  /** Portrait in public/ (WebP). Leave empty until the owner supplies one; the page then shows no photo slot. */
  portrait: "/images/portrait.webp" as string,
};

/** Results from past roles (from the old Key Achievements list). */
/** context: one line on where and how, from the owner. Cards without it show value and label only. */
export const trackRecord: { value: string; label: string; context?: string }[] = [
  {
    value: "~1 min",
    label: "to generate production and reservoir reports, down from 1–2 hours",
    context: "I moved the report logic from the application into SQL stored procedures, with accurate figures and the exact formats the business requires.",
  },
  {
    value: "30+",
    label: "AWS Lambda functions running in production",
    context: "I split the business logic into independent serverless functions. If one process has a problem, the others keep running, and they’re coordinated so they work together without getting stuck waiting on each other.",
  },
  {
    value: String(currentIndustries.length + pastIndustries.length),
    label: "industries worked across",
    context: "What I learn in one industry carries over, so a new one means learning your business, not starting over.",
  },
  {
    value: "20,000+",
    label: "emails processed every day",
    context: "I built the email service that handles all of a website’s email, including automated messages and scheduled sends.",
  },
  {
    value: "10,000+",
    label: "applications processed at peak time",
    context: "Secure, compliant application workflows with role-based access and audit trails.",
  },
  {
    value: "10+ years",
    label: "building software, mostly C# / .NET",
    context: "The main technology behind the enterprise systems I’ve built and supported, from reporting to integrations.",
  },
];

export const experience = [
  { name: "Oil & Gas", past: false, points: ["Production and reservoir management systems", "Regulatory compliance and reporting", "Cloud ETL pipelines for operational telemetry"] },
  { name: "Retail & e-commerce", past: false, points: ["Beauty, D2C retail and food & beverage brands", "Social commerce with Facebook, TikTok Shop and LINE", "Real-time inventory and order processing"] },
  { name: "Consulting", past: false, points: ["Requirements, scope and architecture"] },
  { name: "Marketing agency", past: false, points: ["Email automation, CMS and analytics"] },
  { name: "Government visa processing", past: true, points: ["Secure, compliant visa workflows", "Role-based access and audit systems"] },
  { name: "Manufacturing", past: true, points: ["Production tracking and equipment management", "Legacy system modernisation"] },
  { name: "HR", past: true, points: ["Recruitment systems", "Employee management"] },
];

type Skill = { name: string; years?: string };

export const skillGroups: { group: string; items: Skill[] }[] = [
  { group: "Languages", items: [{ name: "C# / .NET", years: "9+" }, { name: "SQL", years: "8+" }, { name: "JavaScript / TypeScript", years: "6+" }, { name: "Python", years: "3+" }, { name: "PHP", years: "2" }] },
  { group: "Front end", items: [{ name: "React", years: "4+" }, { name: "Next.js", years: "2+" }, { name: "Material UI", years: "2+" }, { name: "Tailwind CSS", years: "2+" }] },
  {
    group: "Back end & cloud",
    items: [{ name: "ASP.NET Web API", years: "8+" }, { name: "Entity Framework", years: "8+" }, { name: "Azure", years: "4+" }, { name: "Node.js", years: "3+" }, { name: "AWS Lambda", years: "2+" }, { name: "Laravel", years: "2" }, { name: "Redis", years: "2" }, { name: "Docker", years: "2" }],
  },
  { group: "DevOps", items: [{ name: "Azure DevOps", years: "4+" }, { name: "GitHub Actions", years: "2+" }, { name: "GitLab CI/CD", years: "2+" }, { name: "Vercel", years: "2+" }, { name: "Cloudflare", years: "2+" }, { name: "DigitalOcean", years: "2+" }] },
  { group: "Databases", items: [{ name: "SQL Server", years: "9+" }, { name: "MySQL", years: "3+" }, { name: "Oracle", years: "3+" }, { name: "PostgreSQL", years: "2+" }] },
];
