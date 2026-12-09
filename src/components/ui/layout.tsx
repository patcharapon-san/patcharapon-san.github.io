import { Box, Typography } from "@mui/material";
import Link from "next/link";
import type { SxProps, Theme } from "@mui/material/styles";
import type { ReactNode } from "react";
import { ds, layout } from "@/design/tokens";

/** Standard page width with side gutters. */
export function PageContainer({ children, sx }: { children: ReactNode; sx?: SxProps<Theme> }) {
  return (
    <Box sx={[{ maxWidth: layout.containerMax, mx: "auto", px: `${layout.gutter}px` }, ...(Array.isArray(sx) ? sx : [sx])]}>
      {children}
    </Box>
  );
}

/** Small uppercase label above a heading. `ruled` adds the version 3 top rule; `index` numbers it ("01 /"). */
export function Eyebrow({ children, index, ruled = false }: { children: ReactNode; index?: number; ruled?: boolean }) {
  return (
    <Typography
      variant="overline"
      component="p"
      sx={{
        color: "secondary.main",
        display: "flex",
        gap: 3,
        mb: 2.5,
        ...(ruled ? { borderTop: 1, borderColor: "divider", pt: 3.5 } : {}),
      }}
    >
      {index !== undefined && <span>{String(index).padStart(2, "0")} /</span>}
      <span>{children}</span>
    </Typography>
  );
}

type SectionTone = "default" | "alt" | "hero" | "cta" | "band";

/**
 * Navy band: re-points the MUI palette variables inside it, so any component
 * (cards, step flow, links) reads correctly on the dark band without its own variant.
 */
const bandSx = {
  bgcolor: ds("band"),
  color: ds("bandText"),
  "--mui-palette-text-primary": "var(--ds-band-text)",
  "--mui-palette-text-secondary": "var(--ds-band-muted)",
  "--mui-palette-divider": "var(--ds-band-rule)",
  "--mui-palette-background-paper": "transparent",
  "--mui-palette-secondary-main": "var(--ds-band-highlight)",
  "--mui-palette-primary-main": "var(--ds-band-text)",
  "--mui-palette-primary-dark": "var(--ds-band-highlight)",
  "--mui-palette-primary-contrastText": "var(--ds-band)",
} as const;

const toneSx: Record<SectionTone, SxProps<Theme>> = {
  default: { bgcolor: "background.default" },
  alt: { bgcolor: ds("surfaceAlt") },
  hero: { background: ds("heroBg") },
  // Same idea as the band: a navy panel, so buttons inside flip to cream with navy text.
  cta: {
    background: ds("ctaBg"),
    color: ds("ctaText"),
    textAlign: "center",
    "--mui-palette-primary-main": "var(--ds-cta-text)",
    "--mui-palette-primary-dark": "var(--ds-band-highlight)",
    "--mui-palette-primary-contrastText": "var(--ds-cta-bg)",
    "--mui-palette-secondary-main": "var(--ds-band-highlight)",
  },
  band: bandSx,
};

/**
 * Page section with standard vertical padding and an optional eyebrow, title and intro.
 * Every page is built from Sections.
 */
export function Section({
  id,
  tone = "default",
  index,
  eyebrow,
  title,
  intro,
  children,
}: {
  id?: string;
  tone?: SectionTone;
  /** Section number shown before the eyebrow ("01 /"). */
  index?: number;
  eyebrow?: ReactNode;
  title?: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <Box
      component="section"
      id={id}
      sx={[{ py: { xs: `${layout.sectionY.mobile}px`, md: `${layout.sectionY.desktop}px` } }, toneSx[tone]] as SxProps<Theme>}
    >
      <PageContainer>
        {eyebrow && (
          <Eyebrow index={index} ruled={tone !== "cta"}>
            {eyebrow}
          </Eyebrow>
        )}
        {title && (
          <Typography variant="h2" component="h2" sx={{ mb: intro ? 3 : 8, maxWidth: 760, mx: tone === "cta" ? "auto" : 0 }}>
            {title}
          </Typography>
        )}
        {intro && (
          <Typography sx={{ color: tone === "cta" ? "inherit" : "text.secondary", opacity: tone === "cta" ? 0.8 : 1, mb: 8, maxWidth: 640, mx: tone === "cta" ? "auto" : 0 }}>
            {intro}
          </Typography>
        )}
        {children}
      </PageContainer>
    </Box>
  );
}

/** Title block at the top of inner pages. */
export function PageHeader({
  eyebrow,
  title,
  intro,
  back,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  intro?: ReactNode;
  /** Optional link back to the parent page, shown above the eyebrow. */
  back?: { href: string; label: string };
}) {
  return (
    <Box component="header" sx={{ pt: { xs: back ? 8 : 14, md: back ? 10 : 22 }, pb: { xs: 10, md: 14 }, background: ds("heroBg"), borderBottom: 1, borderColor: "divider" }}>
      <PageContainer>
        {back && (
          <Box component={Link} href={back.href} sx={{ display: "inline-block", mb: 6, color: "primary.main", fontWeight: 600, fontSize: "0.875rem", textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>
            ← {back.label}
          </Box>
        )}
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <Typography variant="h1" sx={{ mb: intro ? 5 : 0 }}>
          {title}
        </Typography>
        {intro && (
          <Typography sx={{ fontSize: "1.1875rem", color: "text.secondary", maxWidth: 640 }}>{intro}</Typography>
        )}
      </PageContainer>
    </Box>
  );
}
