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
        intro="Delivered projects for beauty and D2C retail, food & beverage, marketing, consulting clients, oil & gas, government, manufacturing and HR. Each one shows the problem, the result and the delivery steps I covered. Client names stay private."
      />
      <Section>
        <Suspense fallback={null}>
          <WorkList />
        </Suspense>
      </Section>
    </>
  );
}
