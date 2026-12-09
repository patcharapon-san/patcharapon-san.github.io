import type { Metadata } from "next";
import { Box, Typography } from "@mui/material";
import { ArrowLink, Card, PageHeader, Section, TagList } from "@/components/ui";
import { ds, radius } from "@/design/tokens";
import { deliverySteps, services, workingPromises } from "@/data/site";

export const metadata: Metadata = {
  title: "Services · Patcharapon Sangsatra",
  description: "Social-commerce automation, e-commerce builds, integrations and CI/CD, and technical consulting. Requirements to production, working with your team.",
};

const mono = "var(--font-jetbrains-mono), monospace";

export default function ServicesPage() {
  return (
    <>
      <PageHeader eyebrow="Services" title="Every step of the project, with your team" intro="Requirements, design, build, deploy and audit. Bring me in for one step or for all of them." />

      <Section>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 5, mt: -4 }}>
          {services.map((s, i) => (
            <Card key={s.title} sx={{ p: 7, flexDirection: "row", flexWrap: "wrap", columnGap: 10, rowGap: 6 }}>
              <Box sx={{ flex: "1 1 340px", minWidth: 0, display: "flex", flexDirection: "column", gap: 2.5 }}>
                <Typography sx={{ fontFamily: mono, fontSize: "0.8125rem", color: "secondary.main" }}>{String(i + 1).padStart(2, "0")}</Typography>
                <Typography variant="h2" sx={{ fontSize: "1.625rem" }}>
                  {s.title}
                </Typography>
                <Typography sx={{ color: "text.secondary" }}>{s.text}</Typography>
                {s.stack && (
                  <Box sx={{ mt: 1 }}>
                    <TagList items={s.stack} tone="outline" />
                  </Box>
                )}
              </Box>
              <Box sx={{ flex: "1 1 340px", minWidth: 0, display: "flex", flexDirection: "column", gap: 3 }}>
                <Typography sx={{ fontFamily: mono, fontSize: "0.75rem", letterSpacing: "0.08em", textTransform: "uppercase", color: "text.secondary" }}>What you get</Typography>
                <Box component="ul" sx={{ m: 0, p: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 2 }}>
                  {s.gets.map((g) => (
                    <Box component="li" key={g} sx={{ display: "flex", gap: 2.5, fontSize: "0.9375rem" }}>
                      <Box component="span" aria-hidden sx={{ color: "primary.main", fontWeight: 700 }}>
                        ✓
                      </Box>
                      {g}
                    </Box>
                  ))}
                </Box>
                <Box sx={{ mt: "auto", display: "flex", flexWrap: "wrap", columnGap: 6, rowGap: 2 }}>
                  <ArrowLink href={s.proof.href}>{s.proof.label}</ArrowLink>
                  {s.demo && <ArrowLink href={s.demo.href}>{s.demo.label}</ArrowLink>}
                </Box>
              </Box>
            </Card>
          ))}
        </Box>
      </Section>

      <Section tone="alt" eyebrow="How I work" title="From first call to running in production">
        <Box component="ol" sx={{ listStyle: "none", m: 0, p: 0, mt: -2 }}>
          {deliverySteps.map((s, i) => (
            <Box component="li" key={s.title} sx={{ display: "flex", gap: 5, alignItems: "flex-start", py: 4.5, borderTop: 1, borderColor: "divider" }}>
              <Box sx={{ flex: "none", width: 44, height: 44, borderRadius: "50%", bgcolor: ds("primarySoft"), color: "primary.main", display: "grid", placeItems: "center", fontFamily: mono, fontSize: "0.875rem", fontWeight: 600 }}>
                {String(i + 1).padStart(2, "0")}
              </Box>
              <Box sx={{ display: "flex", flexWrap: "wrap", columnGap: 8, rowGap: 1, flex: 1, minWidth: 0, alignItems: "baseline" }}>
                <Typography variant="h3" sx={{ flex: "0 1 280px", fontSize: "1.25rem" }}>
                  {s.title}
                </Typography>
                <Typography sx={{ flex: "1 1 320px", color: "text.secondary", fontSize: "0.9375rem" }}>{s.text}</Typography>
              </Box>
            </Box>
          ))}
        </Box>
        <Box sx={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 4, mt: 8 }}>
          {workingPromises.map((p) => (
            <Box key={p.title} sx={{ p: 5, bgcolor: "background.paper", border: 1, borderColor: "divider", borderRadius: `${radius.md}px` }}>
              <Typography variant="h3" sx={{ fontSize: "1.0625rem", mb: 1.5 }}>
                {p.title}
              </Typography>
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                {p.text}
              </Typography>
            </Box>
          ))}
        </Box>
      </Section>
    </>
  );
}
