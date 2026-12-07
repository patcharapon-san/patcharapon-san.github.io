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
        intro="Real projects in retail, e-commerce, energy data, government, manufacturing and HR. Each shows the problem, the result and which delivery steps I covered. Client names are kept private."
      />
      <Section>
        <Suspense fallback={null}>
          <WorkList />
        </Suspense>
      </Section>
    </>
  );
}
