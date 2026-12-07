/**
 * Design-system components. New pages use only these + tokens from `@/design/tokens`.
 * No hard-coded colors, font sizes or spacing in pages.
 */
export { PageContainer, Section, PageHeader, Eyebrow } from "./layout";
export { Card, Tag, TagList, Stat, Thumb, ArrowLink, Grid } from "./content";
export { Button, StepFlow, ProjectCard, DemoFrame, FormField, ThemeToggle, STEP_LABEL } from "./patterns";
export type { DeliveryStep } from "./patterns";
export { FlowDiagram, PipelineDiagram, IndustryTiles } from "./visuals";
export { default as SiteNav } from "./SiteNav";
export { default as SiteFooter } from "./SiteFooter";
export { default as HeroDemo } from "./HeroDemo";
export { default as ProjectTile } from "./ProjectTile";
export { default as WorkList } from "./WorkList";
export { default as DemoCard } from "./DemoCard";
export { default as ContactForm } from "./ContactForm";
export { DemoGuide, useStepPlayer, guideSpot, GUIDE_STEP_MS } from "./DemoGuide";
export type { DemoCaption, StepPlayer } from "./DemoGuide";
