"use client";
import { Box, Button as MuiButton, IconButton, TextField, Tooltip, Typography } from "@mui/material";
import type { TextFieldProps } from "@mui/material";
import { useColorScheme } from "@mui/material/styles";
import DarkModeOutlined from "@mui/icons-material/DarkModeOutlined";
import LightModeOutlined from "@mui/icons-material/LightModeOutlined";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { ds, radius } from "@/design/tokens";
import { STEP_LABEL, type DeliveryStep } from "@/data/projects";
import { ArrowLink, Card, Stat, Tag, TagList, Thumb } from "./content";

/* ---------- Button ---------- */

type ButtonVariant = "primary" | "secondary" | "ghost";

/** Site button. Pass `href` for a link. */
export function Button({
  variant = "primary",
  size = "medium",
  href,
  children,
  onClick,
  type,
  disabled,
}: {
  variant?: ButtonVariant;
  size?: "small" | "medium" | "large";
  href?: string;
  children: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  const muiVariant = variant === "primary" ? "contained" : variant === "secondary" ? "outlined" : "text";
  const linkProps = href ? { component: Link, href } : {};
  return (
    <MuiButton
      {...linkProps}
      variant={muiVariant}
      color={variant === "secondary" ? "inherit" : "primary"}
      size={size}
      onClick={onClick}
      type={type}
      disabled={disabled}
      sx={variant === "secondary" ? { borderColor: "divider", color: "text.primary" } : undefined}
    >
      {children}
    </MuiButton>
  );
}

/* ---------- Delivery steps ---------- */

export { STEP_LABEL } from "@/data/projects";
export type { DeliveryStep } from "@/data/projects";

export function StepFlow({ steps }: { steps: { title: string; text: string; href?: string }[] }) {
  return (
    <Box component="ol" sx={{ listStyle: "none", p: 0, m: 0, display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: `repeat(${steps.length}, 1fr)` }, borderTop: 1, borderColor: "divider" }}>
      {steps.map((s, i) => (
        <Box
          key={s.title}
          component="li"
          sx={{ display: "flex", flexDirection: "column", gap: 2, py: 5, px: { xs: 0, md: 5 }, borderBottom: { xs: 1, md: 0 }, borderLeft: { xs: 0, md: i === 0 ? 0 : 1 }, borderColor: "divider", "&:first-of-type": { pl: 0 } }}
        >
          <Typography sx={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontWeight: 700, fontSize: "2.5rem", lineHeight: 1, color: "secondary.main" }}>
            {String(i + 1).padStart(2, "0")}
          </Typography>
          <Typography variant="h3">{s.title}</Typography>
          <Typography variant="body2" sx={{ color: "text.secondary", flexGrow: 1 }}>
            {s.text}
          </Typography>
          {s.href && <ArrowLink href={s.href}>See proof</ArrowLink>}
        </Box>
      ))}
    </Box>
  );
}

/* ---------- Project card ---------- */

export function ProjectCard({
  meta,
  title,
  summary,
  stats = [],
  steps,
  href,
  visual,
  past,
}: {
  meta: string;
  title: string;
  summary: string;
  stats?: { value: ReactNode; label: ReactNode }[];
  /** `[]` shows a placeholder: the owner has not supplied the steps yet. Leave undefined to hide. */
  steps?: DeliveryStep[];
  href?: string;
  /** Diagram or demo visual. Omit to show no visual. */
  visual?: ReactNode;
  past?: boolean;
}) {
  return (
    <Card sx={{ borderTop: 3, borderTopColor: "primary.main", borderRadius: `0 0 ${radius.lg}px ${radius.lg}px`, ...(past ? { opacity: 0.9 } : {}) }}>
      {visual && <Thumb height="auto">{visual}</Thumb>}
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 2 }}>
        <Typography sx={{ fontFamily: "var(--font-jetbrains-mono), monospace", fontSize: "0.75rem", color: "secondary.main" }}>{meta}</Typography>
        {past && <Tag tone="outline">Past work</Tag>}
      </Box>
      <Typography variant="h3" component="h3">
        {title}
      </Typography>
      <Typography sx={{ color: "text.secondary", fontSize: "0.9375rem" }}>{summary}</Typography>
      {stats.length > 0 && (
        <Box sx={{ display: "flex", flexWrap: "wrap", columnGap: 6, rowGap: 2, my: 1 }}>
          {stats.map((s, i) => (
            <Stat key={i} value={s.value} label={s.label} />
          ))}
        </Box>
      )}
      {steps && (
        <Box sx={{ mt: "auto", pt: 1.5 }}>
          {steps.length > 0 ? (
            <TagList items={steps.map((s) => STEP_LABEL[s])} />
          ) : (
            <Typography sx={{ fontFamily: "var(--font-jetbrains-mono), monospace", fontSize: "0.6875rem", color: "text.secondary" }}>
              [STEPS COVERED · from owner]
            </Typography>
          )}
        </Box>
      )}
      {href && <ArrowLink href={href}>Read the case study</ArrowLink>}
    </Card>
  );
}

/* ---------- Demo frame ---------- */

/**
 * Wraps an interactive demo. Shows a light preview first and only mounts the demo
 * after the visitor clicks, so pages stay fast.
 */
export function DemoFrame({ label, preview, children, note }: { label: string; preview: ReactNode; children?: ReactNode; note?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <Box sx={{ bgcolor: "background.paper", border: 1, borderColor: ds("ink"), borderRadius: `${radius.lg}px`, boxShadow: ds("shadowSm"), overflow: "hidden" }}>
      <Box sx={{ px: 4, py: 2.5, borderBottom: 1, borderColor: ds("ink"), fontFamily: "var(--font-jetbrains-mono), monospace", fontSize: "0.75rem", color: "text.secondary" }}>
        {label}
      </Box>
      <Box sx={{ p: 5 }}>{open && children ? children : preview}</Box>
      {(note || children) && (
        <Box sx={{ px: 5, pb: 3.5, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 2 }}>
          {note && (
            <Typography variant="body2" sx={{ color: "text.secondary", fontSize: "0.75rem" }}>
              {note}
            </Typography>
          )}
          {children && !open && (
            <Button size="small" variant="ghost" onClick={() => setOpen(true)}>
              Run demo
            </Button>
          )}
        </Box>
      )}
    </Box>
  );
}

/* ---------- Form field ---------- */

/** Labelled input with error text. `multiline` for a textarea, `select` with children for a dropdown. */
export function FormField(props: TextFieldProps & { name: string; label: string }) {
  return <TextField variant="outlined" {...props} />;
}

/* ---------- Theme toggle ---------- */

export function ThemeToggle() {
  const { mode, systemMode, setMode } = useColorScheme();
  if (!mode) return <Box sx={{ width: 40, height: 40 }} />; // not hydrated yet
  const current = mode === "system" ? systemMode : mode;
  const next = current === "dark" ? "light" : "dark";
  return (
    <Tooltip title={`Switch to ${next} mode`}>
      <IconButton aria-label={`Switch to ${next} mode`} onClick={() => setMode(next)} sx={{ color: "text.primary" }}>
        {current === "dark" ? <LightModeOutlined /> : <DarkModeOutlined />}
      </IconButton>
    </Tooltip>
  );
}
