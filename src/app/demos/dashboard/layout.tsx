import type { Metadata } from "next";
import { demos } from "@/data/demos";

const demo = demos.find((d) => d.slug === "dashboard")!;

export const metadata: Metadata = {
  title: `${demo.name} · Live demo · Patcharapon Sangsatra`,
  description: demo.summary,
};

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return children;
}
