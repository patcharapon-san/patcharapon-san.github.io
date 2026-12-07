/** About page content. Facts come from the owner's previous About and Skills pages. */

export const aboutIntro = {
  name: "Patcharapon Sangsatra",
  lead: "Freelance developer and technical consultant. Building software since 2015, from enterprise .NET systems to e-commerce and cloud data pipelines.",
  quote: "Code is poetry written for machines, but it should always serve humanity.",
};

/** Results from past roles (from the old Key Achievements list). */
export const trackRecord = [
  { value: "96%", label: "faster report generation" },
  { value: "30+", label: "AWS Lambda functions in production" },
  { value: "99.9%", label: "uptime for critical business systems" },
  { value: "20,000+", label: "emails processed every day" },
  { value: "10,000+", label: "visa applications at peak time" },
  { value: ".NET 4.8 → 8", label: "production framework migration" },
];

export const experience = [
  { name: "Oil & Gas", past: false, points: ["Production and reservoir management systems", "Regulatory compliance and reporting", "Cloud ETL pipelines for operational telemetry"] },
  { name: "Retail & e-commerce", past: false, points: ["Beauty, D2C retail and food & beverage brands", "Social commerce with Facebook, TikTok Shop and LINE", "Real-time inventory and order processing"] },
  { name: "Consulting & marketing agency", past: false, points: ["Requirements, scope and architecture", "Email automation, CMS and analytics"] },
  { name: "Government visa processing", past: true, points: ["Secure, compliant visa workflows", "Role-based access and audit systems"] },
  { name: "Manufacturing", past: true, points: ["Production tracking and equipment management", "Legacy system modernisation"] },
  { name: "HR", past: true, points: ["Recruitment systems", "Employee management"] },
];

type Skill = { name: string; years?: string };

export const skillGroups: { group: string; items: Skill[] }[] = [
  { group: "Languages", items: [{ name: "C# / .NET", years: "9+" }, { name: "SQL", years: "8+" }, { name: "JavaScript / TypeScript", years: "6+" }, { name: "Python", years: "3+" }, { name: "PHP" }] },
  { group: "Front end", items: [{ name: "React", years: "4+" }, { name: "Next.js", years: "2+" }, { name: "Material UI", years: "2+" }, { name: "Tailwind CSS", years: "2+" }] },
  {
    group: "Back end & cloud",
    items: [{ name: "ASP.NET Web API", years: "8+" }, { name: "Entity Framework", years: "8+" }, { name: "Azure", years: "4+" }, { name: "Node.js", years: "3+" }, { name: "AWS Lambda", years: "2+" }, { name: "Laravel" }, { name: "Redis" }, { name: "Docker" }],
  },
  { group: "DevOps", items: [{ name: "Azure DevOps", years: "4+" }, { name: "GitHub Actions", years: "2+" }, { name: "GitLab CI/CD", years: "2+" }, { name: "Vercel", years: "2+" }, { name: "Cloudflare", years: "2+" }, { name: "DigitalOcean", years: "2+" }] },
  { group: "Databases", items: [{ name: "SQL Server", years: "9+" }, { name: "MySQL", years: "3+" }, { name: "Oracle", years: "3+" }, { name: "PostgreSQL", years: "2+" }] },
];
