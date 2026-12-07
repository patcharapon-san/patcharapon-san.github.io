import type { Project } from "@/data/projects";
import { ProjectCard } from "./patterns";
import { FlowDiagram } from "./visuals";

/** A project from `src/data/projects.ts` as a card, with its diagram and case-study link. */
export default function ProjectTile({ project: p, showSteps = true }: { project: Project; showSteps?: boolean }) {
  return (
    <ProjectCard
      meta={p.meta}
      title={p.title}
      summary={p.summary}
      stats={p.stats}
      steps={showSteps ? p.steps : p.steps.length ? p.steps : undefined}
      past={p.past}
      href={p.caseStudy ? `/work/${p.slug}` : undefined}
      visual={p.diagram ? <FlowDiagram nodes={p.diagram.nodes} highlight={p.diagram.key} label={p.diagram.label} /> : undefined}
    />
  );
}
