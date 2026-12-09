import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Box, MenuItem, Typography } from "@mui/material";
import { colors, ds, radius, typography, type ColorToken } from "@/design/tokens";
import {
  Button,
  Card,
  DemoFrame,
  FormField,
  Grid,
  PageHeader,
  ProjectCard,
  Section,
  Stat,
  StepFlow,
  TagList,
  ThemeToggle,
} from "@/components/ui";

export const metadata: Metadata = {
  title: "Design system · Patcharapon Sangsatra",
  robots: { index: false, follow: false },
};

const swatches = (Object.keys(colors.light) as ColorToken[]).filter((k) => !/Bg$|shadow/.test(k));

export default function DesignSystemPage() {
  // Internal reference: available in `npm run dev` only, hidden on the live site.
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <>
      <PageHeader
        eyebrow="Internal · design system"
        title="Tokens & components"
        intro="Look A is the light theme, Look B is dark mode. Every new page is built only from these parts."
      />

      <Section eyebrow="Mode" title="Color scheme">
        <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
          <ThemeToggle />
          <Typography sx={{ color: "text.secondary" }}>Switch light / dark. The choice is saved in this browser.</Typography>
        </Box>
      </Section>

      <Section tone="alt" eyebrow="Tokens" title="Colors">
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "repeat(2, 1fr)", md: "repeat(5, 1fr)" }, gap: 3 }}>
          {swatches.map((k) => (
            <Card key={k} sx={{ p: 3, gap: 1 }}>
              <Box sx={{ height: 48, borderRadius: `${radius.sm}px`, bgcolor: ds(k), border: 1, borderColor: "divider" }} />
              <Typography variant="body2" sx={{ fontWeight: 600 }}>{k}</Typography>
              <Typography variant="body2" sx={{ color: "text.secondary", fontSize: "0.75rem" }}>{ds(k)}</Typography>
            </Card>
          ))}
        </Box>
      </Section>

      <Section eyebrow="Tokens" title="Typography">
        <Typography variant="overline" component="p">Eyebrow · JetBrains Mono</Typography>
        <Typography variant="h1">Heading 1 · Give me the problem.</Typography>
        <Typography variant="h2" sx={{ mt: 4 }}>Heading 2 · From first idea to production, alongside your team</Typography>
        <Typography variant="h3" sx={{ mt: 4 }}>Heading 3 · Card title</Typography>
        <Typography sx={{ mt: 4, maxWidth: 640 }}>
          Body · Inter {typography.size.md}. Requirements, design, build, deployment and audit: every step, with your team.
        </Typography>
        <Typography variant="body2" sx={{ mt: 2, color: "text.secondary" }}>Small / muted text.</Typography>
      </Section>

      <Section tone="alt" eyebrow="Components" title="Buttons & tags">
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 3, mb: 6 }}>
          <Button>Start a project</Button>
          <Button variant="secondary">Try a live demo →</Button>
          <Button variant="ghost">Ghost</Button>
          <Button size="small">Small</Button>
          <Button disabled>Disabled</Button>
        </Box>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
          <TagList items={["Req", "Design", "Build", "DevOps", "Audit", "Consult"]} />
          <TagList tone="outline" items={["Facebook", "TikTok Shop", "LINE", "Shopify"]} />
        </Box>
      </Section>

      <Section eyebrow="Components" title="StepFlow">
        <StepFlow
          steps={[
            { title: "Requirements & consulting", text: "Find the real problem, write the scope and plan.", href: "#" },
            { title: "Design & architecture", text: "Pick what fits your budget, scale and team.", href: "#" },
            { title: "Build", text: "Web, back end, integrations, data and automation.", href: "#" },
            { title: "Deploy & DevOps", text: "CI/CD, staging, runbooks. Shipped and kept running.", href: "#" },
            { title: "Audit & improve", text: "Tests, monitoring, reviews and fixes.", href: "#" },
          ]}
        />
      </Section>

      <Section tone="alt" eyebrow="Components" title="ProjectCard & Stat">
        <Grid cols={3}>
          <ProjectCard
            meta="Example · Industry · Market"
            title="Example project card"
            summary="Sample text to show the layout. Real cards use owner-verified facts only."
            stats={[{ value: "00", label: "example stat" }, { value: "0/0", label: "example stat" }]}
            steps={["requirements", "design", "build", "devops"]}
            href="#"
          />
          <Card>
            <Typography variant="h3">Card</Typography>
            <Typography sx={{ color: "text.secondary" }}>Base surface for any content block.</Typography>
            <Box sx={{ display: "flex", gap: 4, mt: 2 }}>
              <Stat value="00" label="Stat label" />
              <Stat value="0 min" label="Stat label" />
            </Box>
          </Card>
          <DemoFrame
            label="live demo · example"
            note="Sample data."
            preview={<Typography variant="body2" sx={{ color: "text.secondary" }}>Light preview shown first.</Typography>}
          >
            <Typography variant="body2">The full demo mounts here after a click.</Typography>
          </DemoFrame>
        </Grid>
      </Section>

      <Section eyebrow="Components" title="Form fields">
        <Box sx={{ display: "grid", gap: 4, maxWidth: 520 }}>
          <FormField name="name" label="Name" />
          <FormField name="email" label="Email" type="email" error helperText="Example error: enter a valid email" />
          <FormField name="projectType" label="Project type" select defaultValue="build">
            <MenuItem value="consulting">Consulting</MenuItem>
            <MenuItem value="build">Build</MenuItem>
            <MenuItem value="audit-devops">Audit & DevOps</MenuItem>
            <MenuItem value="other">Other</MenuItem>
          </FormField>
          <FormField name="message" label="Message" multiline minRows={4} />
        </Box>
      </Section>

      <Section tone="cta" title="Section tone: cta" intro="Closing call to action used at the end of every page.">
        <Button>Start a project</Button>
      </Section>
    </>
  );
}
