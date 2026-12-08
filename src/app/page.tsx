import { Box, Typography } from "@mui/material";
import { Button, DemoCard, HeroDemo, IndustryTiles, PageContainer, ProjectTile, Section, StepFlow } from "@/components/ui";
import { ds } from "@/design/tokens";
import { demos } from "@/data/demos";
import { featuredProjects } from "@/data/projects";
import { currentIndustries, deliverySteps, pastIndustries, services } from "@/data/site";

const HOME_DEMOS = ["ecommerce", "etl"];

export default function Home() {
  const homeDemos = HOME_DEMOS.map((slug) => demos.find((d) => d.slug === slug)).filter((d) => d !== undefined);
  return (
    <>
      <Box component="section" sx={{ background: ds("heroBg"), pt: { xs: 12, md: 22 }, pb: { xs: 12, md: 20 }, borderBottom: 1, borderColor: "divider" }}>
        <PageContainer sx={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: 14 }}>
          <Box sx={{ flex: "1.15 1 480px", minWidth: 0 }}>
            <Typography variant="overline" component="p" sx={{ color: "secondary.main", mb: 4.5 }}>
              Freelance developer &amp; technical consultant
            </Typography>
            <Typography variant="h1" sx={{ mb: 6 }}>
              Give me the problem.
              <br />
              <Box component="span" sx={{ color: "secondary.main" }}>
                I&apos;ll take it to production.
              </Box>
            </Typography>
            <Typography sx={{ fontSize: "1.1875rem", color: "text.secondary", maxWidth: 540, mb: 8 }}>
              Requirements, design, build, deployment and audit: I can cover every step, working with your team or leading it. For businesses in Thailand and worldwide.
            </Typography>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
              <Button href="/contact" size="large">
                Start a project
              </Button>
              <Button href="/demos" size="large" variant="secondary">
                Try a live demo →
              </Button>
            </Box>
          </Box>
          <Box sx={{ flex: "1 1 440px", minWidth: 0 }}>
            <HeroDemo />
          </Box>
        </PageContainer>
      </Box>

      <Section tone="band" index={1} eyebrow="How I work" title="From first idea to production, alongside your team.">
        <StepFlow steps={deliverySteps} />
      </Section>

      <Section index={2} eyebrow="Selected work" title="Problems I've solved">
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)" }, gap: 5 }}>
          {featuredProjects.map((p) => (
            <ProjectTile key={p.slug} project={p} />
          ))}
        </Box>
        <Box sx={{ mt: 8 }}>
          <Button href="/work" variant="secondary">
            See all work →
          </Button>
        </Box>
      </Section>

      <Section
        tone="alt"
        index={3}
        eyebrow="Industries"
        title="Experience across industries, ready for yours"
        intro="Orders, data, integrations and deployments look much the same from one industry to the next. What I learned in each of these carries over, so a new industry means learning your business, not starting over."
      >
        <IndustryTiles items={[...currentIndustries, ...pastIndustries]} open={{ label: "Your industry next", text: "Not listed? Tell me about your business.", href: "/contact" }} />
      </Section>

      <Section id="demos" index={4} eyebrow="Try it yourself" title="Live demos">
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: 5 }}>
          {homeDemos.map((d) => (
            <DemoCard key={d.slug} demo={d} headingLevel="h3" />
          ))}
        </Box>
      </Section>

      <Section tone="alt" index={5} eyebrow="Services" title="What I can do for you">
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(5, 1fr)" }, columnGap: 6, borderTop: 1, borderColor: "divider" }}>
          {services.map((s, i) => (
            <Box key={s.title} component="a" href="/services" sx={{ py: 5.5, borderBottom: 1, borderColor: "divider", color: "inherit", textDecoration: "none", "&:hover h3": { textDecoration: "underline", textDecorationColor: ds("highlight"), textUnderlineOffset: "4px" } }}>
              <Typography sx={{ fontFamily: "var(--font-jetbrains-mono), monospace", fontSize: "0.75rem", color: "secondary.main" }}>{String(i + 1).padStart(2, "0")}</Typography>
              <Typography variant="h3" sx={{ mt: 1.5, mb: 2, fontSize: "1.25rem" }}>
                {s.title}
              </Typography>
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                {s.short}
              </Typography>
            </Box>
          ))}
        </Box>
      </Section>
    </>
  );
}
