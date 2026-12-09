import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Box, Typography } from "@mui/material";
import { ArrowLink, Button, PageContainer, PipelineDiagram, Section, TagList } from "@/components/ui";
import { ds, radius } from "@/design/tokens";
import { STEP_LABEL, caseStudyProjects } from "@/data/projects";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return caseStudyProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = caseStudyProjects.find((x) => x.slug === slug);
  return p ? { title: `${p.title} · Case study`, description: p.caseStudy?.summary } : {};
}

const mono = "var(--font-jetbrains-mono), monospace";

export default async function CaseStudyPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const p = caseStudyProjects.find((x) => x.slug === slug);
  if (!p || !p.caseStudy) notFound();
  const c = p.caseStudy;
  const facts = [
    { label: "Industry", value: p.industry },
    { label: "Market", value: c.market },
    p.steps.length
      ? { label: "Steps covered", value: p.steps.map((s) => STEP_LABEL[s]).join(" · ") }
      : { label: "Status", value: "Delivered · in production" },
  ];
  const others = caseStudyProjects.filter((x) => x.slug !== p.slug);

  return (
    <>
      <Box component="header" sx={{ background: ds("heroBg"), pt: { xs: 8, md: 10 }, pb: { xs: 10, md: 12 } }}>
        <PageContainer sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <Box component={Link} href="/work" sx={{ alignSelf: "flex-start", color: "primary.main", fontWeight: 600, fontSize: "0.875rem", textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>
            ← All work
          </Box>
          <Typography variant="overline" component="p" sx={{ color: "secondary.main" }}>
            Case study · {p.industry}
          </Typography>
          <Typography variant="h1" sx={{ maxWidth: 860 }}>
            {p.title}
          </Typography>
          <Typography sx={{ fontSize: "1.1875rem", color: "text.secondary", maxWidth: 720 }}>{c.summary}</Typography>
          <Box component="dl" sx={{ m: 0, mt: 3, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 3 }}>
            {facts.map((f) => (
              <Box key={f.label} sx={{ border: 1, borderColor: "divider", borderRadius: `${radius.md}px`, px: 4, py: 3.5, bgcolor: "background.paper" }}>
                <Typography component="dt" sx={{ fontFamily: mono, fontSize: "0.75rem", color: "text.secondary" }}>
                  {f.label}
                </Typography>
                <Typography component="dd" sx={{ m: 0, mt: 1, fontWeight: 600 }}>
                  {f.value}
                </Typography>
              </Box>
            ))}
          </Box>
        </PageContainer>
      </Box>

      <Section>
        <Box sx={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 4 }}>
          {c.highlights.map((h) => (
            <Box key={h.label} sx={{ borderRadius: `${radius.lg}px`, p: 6, bgcolor: ds("primarySoft") }}>
              <Typography sx={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontWeight: 700, fontSize: "2.75rem", lineHeight: 1.1, color: "secondary.main" }}>{h.value}</Typography>
              <Typography sx={{ fontSize: "0.9375rem" }}>{h.label}</Typography>
            </Box>
          ))}
        </Box>

        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 10, mt: 12 }}>
          <Box sx={{ flex: "1 1 420px", minWidth: 0 }}>
            <Typography variant="overline" component="p" sx={{ color: "secondary.main", mb: 2 }}>
              01 · Problem
            </Typography>
            <Typography variant="h2" sx={{ fontSize: "1.75rem", mb: 3 }}>
              {c.problemTitle}
            </Typography>
            <Typography sx={{ color: "text.secondary", mb: 3.5 }}>{c.problemIntro}</Typography>
            <Box component="ul" sx={{ m: 0, pl: 5, display: "flex", flexDirection: "column", gap: 1.5, fontSize: "0.9375rem" }}>
              {c.problems.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </Box>
          </Box>
          <Box sx={{ flex: "1 1 420px", minWidth: 0 }}>
            <Typography variant="overline" component="p" sx={{ color: "secondary.main", mb: 2 }}>
              03 · Result
            </Typography>
            <Typography variant="h2" sx={{ fontSize: "1.75rem", mb: 3 }}>
              {c.resultTitle}
            </Typography>
            <Box component="ul" sx={{ m: 0, pl: 5, display: "flex", flexDirection: "column", gap: 1.5, fontSize: "0.9375rem" }}>
              {c.results.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </Box>
            {c.feedback && (
              <Box component="blockquote" sx={{ m: 0, mt: 5, px: 5, py: 4, borderRadius: `${radius.md}px`, bgcolor: ds("surfaceAlt"), color: "text.secondary", fontSize: "0.9375rem" }}>
                {c.feedback}
              </Box>
            )}
          </Box>
        </Box>
      </Section>

      <Section tone="alt" eyebrow="02 · What was built" title={c.builtTitle}>
        <Box sx={{ mt: -2 }}>
          <PipelineDiagram nodes={c.flow} note={c.flowNote} label={c.flow.map((n) => n.title).join(", then ")} />
        </Box>
        <Typography sx={{ color: "text.secondary", maxWidth: 820, mt: 5 }}>{c.built}</Typography>
        <Box sx={{ mt: 5 }}>
          <TagList items={c.stack} tone="outline" />
        </Box>
      </Section>

      <Section>
        <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 4 }}>
          {c.demoHref && (
            <Button href={c.demoHref} variant="secondary" size="large">
              Watch the demo run →
            </Button>
          )}
          <ArrowLink href={others[0] ? `/work/${others[0].slug}` : "/work"}>{others[0] ? "Next case study" : "See all work"}</ArrowLink>
        </Box>
      </Section>
    </>
  );
}
