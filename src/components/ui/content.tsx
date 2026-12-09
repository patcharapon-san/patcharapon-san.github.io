import { Box, Typography } from "@mui/material";
import type { SxProps, Theme } from "@mui/material/styles";
import Link from "next/link";
import type { ReactNode } from "react";
import { ds, radius } from "@/design/tokens";

/** Base surface. All cards use it so borders, radius and padding stay the same. */
export function Card({ children, sx, component = "article" }: { children: ReactNode; sx?: SxProps<Theme>; component?: React.ElementType }) {
  return (
    <Box
      component={component}
      sx={[
        {
          bgcolor: "background.paper",
          border: 1,
          borderColor: "divider",
          borderRadius: `${radius.lg}px`,
          p: 5,
          display: "flex",
          flexDirection: "column",
          gap: 1.5,
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      {children}
    </Box>
  );
}

/** Small pill label for stack, industry or delivery step. */
export function Tag({ children, tone = "soft" }: { children: ReactNode; tone?: "soft" | "outline" }) {
  return (
    <Box
      component="span"
      sx={{
        display: "inline-block",
        fontSize: "0.75rem",
        fontWeight: 600,
        lineHeight: 1.6,
        px: 2,
        borderRadius: `${radius.sm}px`,
        ...(tone === "soft"
          ? { bgcolor: ds("primarySoft"), color: "primary.main" }
          : { border: 1, borderColor: "divider", color: "text.secondary", fontWeight: 400 }),
      }}
    >
      {children}
    </Box>
  );
}

export function TagList({ items, tone }: { items: string[]; tone?: "soft" | "outline" }) {
  return (
    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
      {items.map((t) => (
        <Tag key={t} tone={tone}>
          {t}
        </Tag>
      ))}
    </Box>
  );
}

/** A number + label. Use only owner-verified facts. */
export function Stat({ value, label }: { value: ReactNode; label: ReactNode }) {
  return (
    <Box>
      <Typography sx={{ fontFamily: "var(--font-space-grotesk), var(--font-inter), sans-serif", fontWeight: 700, fontSize: "1.3125rem", lineHeight: 1.3 }}>{value}</Typography>
      <Typography variant="body2" sx={{ color: "text.secondary", fontSize: "0.8125rem" }}>
        {label}
      </Typography>
    </Box>
  );
}

/** Placeholder / visual area at the top of a card. */
export function Thumb({ children, height = 150 }: { children?: ReactNode; height?: number | "auto" }) {
  return (
    <Box
      sx={{
        height,
        minHeight: 150,
        borderRadius: `${radius.md}px`,
        background: ds("thumbBg"),
        display: "grid",
        placeItems: "center",
        fontFamily: "var(--font-jetbrains-mono), monospace",
        fontSize: "0.75rem",
        color: "text.secondary",
        mb: 2.5,
        overflow: "hidden",
      }}
    >
      {children}
    </Box>
  );
}

/** Text link with arrow, in the primary color. */
export function ArrowLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Box
      component={Link}
      href={href}
      sx={{
        display: "inline-flex",
        alignItems: "center",
        alignSelf: "flex-start",
        minHeight: 44,
        color: "primary.main",
        fontWeight: 600,
        fontSize: "0.875rem",
        textDecoration: "none",
        "&:hover": { textDecoration: "underline" },
      }}
    >
      {children} →
    </Box>
  );
}

/** Responsive grid: 1 column on mobile, `cols` from md up. */
export function Grid({ cols = 3, gap = 5, children }: { cols?: number; gap?: number; children: ReactNode }) {
  return (
    <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: `repeat(${cols}, 1fr)` }, gap }}>{children}</Box>
  );
}
