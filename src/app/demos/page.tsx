import type { Metadata } from "next";
import { Box } from "@mui/material";
import { DemoCard, PageHeader, Section } from "@/components/ui";
import { demos } from "@/data/demos";

export const metadata: Metadata = {
  title: "Demos · Patcharapon Sangsatra",
  description: "Four interactive demos on made-up data: social commerce funnel, ETL pipeline run, workflow pipeline and monitoring dashboard.",
};

export default function DemosPage() {
  return (
    <>
      <PageHeader eyebrow="Demos" title="Try the work yourself" intro="Four interactive demos built on made-up data. Each preview loads only when you open it, so this page stays fast." />
      <Section>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: 6, mt: -4 }}>
          {demos.map((d) => (
            <DemoCard key={d.slug} demo={d} />
          ))}
        </Box>
      </Section>
    </>
  );
}
