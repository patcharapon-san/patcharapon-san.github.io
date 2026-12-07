import { Box, Typography } from "@mui/material";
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

/** Small uppercase label above a heading. */
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <Typography variant="overline" component="p" sx={{ color: "primary.main", display: "block", mb: 2.5 }}>
      {children}
    </Typography>
  );
}

type SectionTone = "default" | "alt" | "hero" | "cta";

const toneSx: Record<SectionTone, SxProps<Theme>> = {
  default: { bgcolor: "background.default" },
  alt: { bgcolor: ds("surfaceAlt") },
  hero: { background: ds("heroBg") },
  cta: { background: ds("ctaBg"), color: ds("ctaText"), textAlign: "center" },
};

/**
 * Page section with standard vertical padding and an optional eyebrow, title and intro.
 * Every page is built from Sections.
 */
export function Section({
  id,
  tone = "default",
  eyebrow,
  title,
  intro,
  children,
}: {
  id?: string;
  tone?: SectionTone;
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
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        {title && (
          <Typography variant="h2" component="h2" sx={{ mb: intro ? 3 : 8 }}>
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
export function PageHeader({ eyebrow, title, intro }: { eyebrow?: ReactNode; title: ReactNode; intro?: ReactNode }) {
  return (
    <Box component="header" sx={{ pt: { xs: 14, md: 22 }, pb: { xs: 10, md: 14 }, background: ds("heroBg") }}>
      <PageContainer>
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
