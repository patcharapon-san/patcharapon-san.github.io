import type { Metadata } from "next";
import { Box, Typography } from "@mui/material";
import { PageContainer, Section, Tag } from "@/components/ui";
import { ds, radius } from "@/design/tokens";
import { aboutIntro, experience, skillGroups, trackRecord } from "@/data/about";

export const metadata: Metadata = {
  title: "About · Patcharapon Sangsatra",
  description: "Freelance developer and technical consultant: experience, industries and skills.",
};

const mono = "var(--font-jetbrains-mono), monospace";

export default function AboutPage() {
  return (
    <>
      <Box component="header" sx={{ background: ds("heroBg"), py: { xs: 12, md: 16 } }}>
        <PageContainer sx={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: 12 }}>
          {/* Owner photo; hidden if aboutIntro.portrait is empty. */}
          {aboutIntro.portrait && (
            <Box
              component="img"
              src={aboutIntro.portrait}
              alt={`Portrait of ${aboutIntro.name}`}
              sx={{ flex: "0 0 240px", width: 240, height: 280, mt: { md: 5 }, objectFit: "cover", borderRadius: `${radius.lg}px`, border: 1, borderColor: "divider" }}
            />
          )}
          <Box sx={{ flex: "1 1 420px", minWidth: 0 }}>
            <Typography variant="overline" component="p" sx={{ color: "secondary.main", mb: 2 }}>
              About
            </Typography>
            <Typography variant="h1" sx={{ mb: 4 }}>
              {aboutIntro.name}
            </Typography>
            <Typography sx={{ fontSize: "1.25rem", fontWeight: 500, maxWidth: 680, mb: 3 }}>{aboutIntro.lead}</Typography>
            {aboutIntro.bio.map((para) => (
              <Typography key={para} sx={{ fontSize: "1.0625rem", lineHeight: 1.65, color: "text.secondary", maxWidth: 680, mb: 3 }}>
                {para}
              </Typography>
            ))}
            <Box component="blockquote" sx={{ m: 0, mt: 5, pl: 4, borderLeft: 3, borderColor: "secondary.main", fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: "1.25rem", fontWeight: 500 }}>
              “{aboutIntro.quote}”
            </Box>
          </Box>
        </PageContainer>
      </Box>

      <Section eyebrow="Track record" title="Results from past roles">
        <Box sx={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 4, mt: -2 }}>
          {trackRecord.map((w) => (
            <Box key={w.label} sx={{ border: 1, borderColor: "divider", borderRadius: `${radius.lg}px`, p: 5, bgcolor: "background.paper" }}>
              <Typography sx={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontWeight: 700, fontSize: "1.875rem", lineHeight: 1.15, color: "secondary.main" }}>{w.value}</Typography>
              <Typography sx={{ fontSize: "0.9375rem", color: "text.secondary" }}>{w.label}</Typography>
              {w.context && <Typography sx={{ fontSize: "0.8125rem", color: "text.secondary", mt: 2, pt: 2, borderTop: 1, borderColor: "divider" }}>{w.context}</Typography>}
            </Box>
          ))}
        </Box>
      </Section>

      <Section tone="alt" eyebrow="Experience" title="Industries I've worked in">
        <Box sx={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 4, mt: -2 }}>
          {experience.map((i) => (
            <Box component="article" key={i.name} sx={{ border: 1, borderColor: "divider", borderRadius: `${radius.lg}px`, p: 5, bgcolor: "background.paper", display: "flex", flexDirection: "column", gap: 2.5 }}>
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 2 }}>
                <Typography variant="h3">{i.name}</Typography>
                <Tag tone={i.past ? "outline" : "soft"}>{i.past ? "Past work" : "Current"}</Tag>
              </Box>
              <Box component="ul" sx={{ m: 0, pl: 4.5, fontSize: "0.875rem", color: "text.secondary", display: "flex", flexDirection: "column", gap: 1 }}>
                {i.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </Box>
            </Box>
          ))}
        </Box>
      </Section>

      <Section eyebrow="Skills" title="Skills and years of experience" intro="Numbers show years of hands-on use in real projects.">
        <Box sx={{ mt: -2 }}>
          {skillGroups.map((g) => (
            <Box key={g.group} sx={{ display: "flex", flexWrap: "wrap", columnGap: 6, rowGap: 2.5, py: 4.5, borderTop: 1, borderColor: "divider" }}>
              <Typography variant="h3" sx={{ flex: "0 0 200px", fontSize: "1.0625rem" }}>
                {g.group}
              </Typography>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, flex: "1 1 480px", minWidth: 0 }}>
                {g.items.map((s) => (
                  <Box key={s.name} component="span" sx={{ fontSize: "0.8125rem", px: 3, py: 1.25, borderRadius: `${radius.full}px`, border: 1, borderColor: "divider", bgcolor: "background.paper" }}>
                    {s.name}
                    {s.years && (
                      <Box component="span" sx={{ fontFamily: mono, color: "secondary.main", ml: 1 }}>
                        {s.years}
                      </Box>
                    )}
                  </Box>
                ))}
              </Box>
            </Box>
          ))}
        </Box>
      </Section>
    </>
  );
}
