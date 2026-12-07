"use client";
import { Box, Button as MuiButton, IconButton, TextField, Tooltip, Typography } from "@mui/material";
import type { TextFieldProps } from "@mui/material";
import { useColorScheme } from "@mui/material/styles";
import DarkModeOutlined from "@mui/icons-material/DarkModeOutlined";
import LightModeOutlined from "@mui/icons-material/LightModeOutlined";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { ds, radius } from "@/design/tokens";
import { ArrowLink, Card, Stat, TagList, Thumb } from "./content";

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

export type DeliveryStep = "requirements" | "design" | "build" | "devops" | "audit" | "consulting";

export const STEP_LABEL: Record<DeliveryStep, string> = {
  requirements: "Req",
  design: "Design",
  build: "Build",
  devops: "DevOps",
  audit: "Audit",
  consulting: "Consult",
};

export function StepFlow({ steps }: { steps: { title: string; text: string; href?: string }[] }) {
  return (
    <Box component="ol" sx={{ listStyle: "none", p: 0, m: 0, display: "grid", gridTemplateColumns: { xs: "1fr", md: `repeat(${steps.length}, 1fr)` }, gap: 4 }}>
      {steps.map((s, i) => (
        <Card key={s.title} component="li" sx={{ gap: 2 }}>
          <Typography sx={{ fontFamily: "var(--font-jetbrains-mono), monospace", fontSize: "0.8125rem", color: "primary.main" }}>
            {String(i + 1).padStart(2, "0")}
          </Typography>
          <Typography variant="h3">{s.title}</Typography>
          <Typography variant="body2" sx={{ color: "text.secondary", flexGrow: 1 }}>
            {s.text}
          </Typography>
          {s.href && <ArrowLink href={s.href}>See proof</ArrowLink>}
        </Card>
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
  steps = [],
  href,
  visual,
}: {
  meta: string;
  title: string;
  summary: string;
  stats?: { value: ReactNode; label: ReactNode }[];
  steps?: DeliveryStep[];
  href?: string;
  visual?: ReactNode;
}) {
  return (
    <Card>
      <Thumb>{visual ?? "diagram / demo visual"}</Thumb>
      <Typography sx={{ fontFamily: "var(--font-jetbrains-mono), monospace", fontSize: "0.75rem", color: "primary.main" }}>{meta}</Typography>
      <Typography variant="h3" component="h3">
        {href ? (
          <Box component={Link} href={href} sx={{ color: "inherit", textDecoration: "none", "&:hover": { color: "primary.main" } }}>
            {title}
          </Box>
        ) : (
          title
        )}
      </Typography>
      <Typography sx={{ color: "text.secondary", fontSize: "0.9375rem" }}>{summary}</Typography>
      {stats.length > 0 && (
        <Box sx={{ display: "flex", gap: 4, my: 2 }}>
          {stats.map((s, i) => (
            <Stat key={i} value={s.value} label={s.label} />
          ))}
        </Box>
      )}
      {steps.length > 0 && (
        <Box sx={{ mt: "auto" }}>
          <TagList items={steps.map((s) => STEP_LABEL[s])} />
        </Box>
      )}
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
    <Box sx={{ bgcolor: "background.paper", border: 1, borderColor: "divider", borderRadius: `${radius.xl}px`, boxShadow: ds("shadow"), overflow: "hidden" }}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, px: 3.5, py: 2.5, borderBottom: 1, borderColor: "divider", fontFamily: "var(--font-jetbrains-mono), monospace", fontSize: "0.75rem", color: "text.secondary" }}>
        {[0, 1, 2].map((i) => (
          <Box key={i} sx={{ width: 10, height: 10, borderRadius: "50%", bgcolor: "divider" }} />
        ))}
        <Box component="span" sx={{ ml: 2 }}>
          {label}
        </Box>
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
