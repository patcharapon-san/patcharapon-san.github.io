import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader, Section, WorkList } from "@/components/ui";

export const metadata: Metadata = {
  title: "Work · Patcharapon Sangsatra",
  description: "Projects by industry and delivery step: social commerce, e-commerce, headless Shopify, data pipelines and more.",
};

export default function WorkPage() {
  return (
    <>
      <PageHeader
        eyebrow="Work"
        title="Problems solved, end to end"
        intro="Client names are left out. Each project shows the industry, the market and which delivery steps I covered."
      />
      <Section>
        <Suspense fallback={null}>
          <WorkList />
        </Suspense>
      </Section>
    </>
  );
}
