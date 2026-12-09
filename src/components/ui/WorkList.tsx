"use client";
import { Box, Typography } from "@mui/material";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { radius } from "@/design/tokens";
import { DELIVERY_STEPS, STEP_LABEL, projects, type DeliveryStep } from "@/data/projects";
import { currentIndustries, pastIndustries } from "@/data/site";
import ProjectTile from "./ProjectTile";

const mono = "var(--font-jetbrains-mono), monospace";
// Only industries that have at least one project, so no filter leads to an empty list
const INDUSTRIES: string[] = [...currentIndustries, ...pastIndustries].filter((i) => projects.some((p) => p.industry === i));

function Chip({ label, on, onClick }: { label: string; on: boolean; onClick: () => void }) {
  return (
    <Box
      component="button"
      type="button"
      aria-pressed={on}
      onClick={onClick}
      sx={{
        minHeight: 36,
        px: 3.5,
        borderRadius: `${radius.full}px`,
        border: 1,
        borderColor: on ? "primary.main" : "divider",
        bgcolor: on ? "primary.main" : "transparent",
        color: on ? "primary.contrastText" : "text.primary",
        font: "600 0.8125rem var(--font-inter), sans-serif",
        cursor: "pointer",
        "&:hover": { borderColor: "primary.main" },
        "&:focus-visible": { outline: "2px solid", outlineColor: "primary.main", outlineOffset: 2 },
      }}
    >
      {label}
    </Box>
  );
}

/** All projects with filters by delivery step and industry. Filters live in the URL (?step=, ?industry=). */
export default function WorkList() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const stepParam = params.get("step");
  const step = DELIVERY_STEPS.includes(stepParam as DeliveryStep) ? (stepParam as DeliveryStep) : null;
  const industryParam = params.get("industry");
  const industry = industryParam && INDUSTRIES.includes(industryParam) ? industryParam : null;

  const set = (key: "step" | "industry", value: string | null) => {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const shown = projects.filter((p) => (!step || p.steps.includes(step)) && (!industry || p.industry === industry));

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 7 }}>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 3, p: 5, border: 1, borderColor: "divider", borderRadius: `${radius.lg}px`, bgcolor: "background.paper" }}>
        <Box role="group" aria-label="Filter by delivery step" sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 2 }}>
          <Typography component="span" sx={{ width: 96, fontFamily: mono, fontSize: "0.75rem", color: "text.secondary" }}>
            Step
          </Typography>
          <Chip label="All" on={!step} onClick={() => set("step", null)} />
          {DELIVERY_STEPS.map((s) => (
            <Chip key={s} label={STEP_LABEL[s]} on={step === s} onClick={() => set("step", s)} />
          ))}
        </Box>
        <Box role="group" aria-label="Filter by industry" sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 2 }}>
          <Typography component="span" sx={{ width: 96, fontFamily: mono, fontSize: "0.75rem", color: "text.secondary" }}>
            Industry
          </Typography>
          <Chip label="All" on={!industry} onClick={() => set("industry", null)} />
          {INDUSTRIES.map((i) => (
            <Chip key={i} label={i} on={industry === i} onClick={() => set("industry", i)} />
          ))}
        </Box>
      </Box>

      <Typography aria-live="polite" sx={{ fontSize: "0.875rem", color: "text.secondary" }}>
        {shown.length} {shown.length === 1 ? "project" : "projects"} · “Past work” means delivered, with the support period finished
      </Typography>

      {shown.length > 0 ? (
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)" }, gap: 5 }}>
          {shown.map((p) => (
            <ProjectTile key={p.slug} project={p} />
          ))}
        </Box>
      ) : (
        <Box sx={{ p: 10, textAlign: "center", border: "1px dashed", borderColor: "divider", borderRadius: `${radius.lg}px`, color: "text.secondary" }}>
          No projects match both filters.{" "}
          <Box
            component="button"
            type="button"
            onClick={() => router.replace(pathname, { scroll: false })}
            sx={{ minHeight: 44, px: 3, border: 0, bgcolor: "transparent", color: "primary.main", font: "600 0.9375rem var(--font-inter), sans-serif", cursor: "pointer" }}
          >
            Clear filters
          </Box>
        </Box>
      )}
    </Box>
  );
}
