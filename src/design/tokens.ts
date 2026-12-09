/**
 * Design tokens: the single source of truth for the site's look.
 *
 * Version 3, "navy + cognac" (chosen 2026-12-07; see the design canvas).
 * Light: warm paper background, navy for actions (buttons, links), cognac for highlights
 *        (eyebrow labels, headline accents, section numbers).
 * Dark:  navy page, periwinkle for actions, copper for highlights.
 *
 * Change a value here and every page and component follows.
 * Colors reach MUI through `src/design/theme.ts` (as CSS variables `--mui-palette-*`)
 * and reach plain CSS / Tailwind through `--ds-*` variables written by `TokenStyles`.
 */

export const colors = {
  light: {
    bg: "#f7f5f0",
    surface: "#fffdf9",
    surfaceAlt: "#efebe3",
    text: "#141b2b",
    textMuted: "#5a6070",
    border: "#ddd6c9",
    /** Form field outline: 3:1 against bg/surface (WCAG 1.4.11). */
    fieldBorder: "#7a7f8c",
    /** Strong outline for framed elements (hero demo, demo cards). */
    ink: "#1b2a4a",
    primary: "#1b2a4a",
    primaryHover: "#2a3d66",
    primarySoft: "#e6e9f0",
    onPrimary: "#ffffff",
    /** Cognac. Headings, labels and accents only; not small body text. */
    highlight: "#9a5228",
    success: "#2f7d4f",
    warning: "#a16207",
    danger: "#b42318",
    heroBg: "#f7f5f0",
    /** Full-width accent band (one per page at most). */
    band: "#1b2a4a",
    bandText: "#f3eee6",
    bandMuted: "#b9c2d6",
    bandHighlight: "#e0a270",
    bandRule: "rgba(243, 238, 230, 0.18)",
    ctaBg: "#1b2a4a",
    ctaText: "#f3eee6",
    thumbBg: "#efebe3",
    shadow: "8px 8px 0 #1b2a4a",
    shadowSm: "4px 4px 0 #ddd6c9",
    /* Status colours for the live demos (pipeline and agent states, logs). */
    statusIdle: "#767b88",
    statusIdleBg: "#efebe3",
    statusIdleText: "#5a6070",
    statusActive: "#1b2a4a",
    statusActiveBg: "#e6e9f0",
    statusActiveText: "#1b2a4a",
    statusDone: "#2f7d4f",
    statusDoneBg: "#e5f0e8",
    statusDoneText: "#1f5a37",
    statusLate: "#a16207",
    statusLateBg: "#f7eed6",
    statusLateText: "#7a4a05",
    statusFail: "#b42318",
    statusFailBg: "#f8e4e1",
    statusFailText: "#8a1a12",
    statusRetry: "#9a5228",
    statusRetryBg: "#f3e6dc",
    statusRetryText: "#7a3f1d",
    /* Chart series, in order. */
    chart1: "#1b2a4a",
    chart2: "#9a5228",
    chart3: "#2f7d4f",
    chart4: "#5b7fa6",
    chart5: "#8a5a83",
  },
  dark: {
    bg: "#0c1220",
    surface: "#121a2c",
    surfaceAlt: "#0f1626",
    text: "#e7ecf6",
    textMuted: "#93a0b8",
    border: "#24304a",
    fieldBorder: "#62708a",
    ink: "#3a4a6c",
    primary: "#9db4f0",
    primaryHover: "#b8c9f5",
    primarySoft: "rgba(157, 180, 240, 0.12)",
    onPrimary: "#0c1220",
    highlight: "#e0a270",
    success: "#7fd1a0",
    warning: "#f2c46d",
    danger: "#f59a8f",
    heroBg: "#0c1220",
    band: "#16213a",
    bandText: "#e7ecf6",
    bandMuted: "#a3afc6",
    bandHighlight: "#e0a270",
    bandRule: "rgba(231, 236, 246, 0.14)",
    ctaBg: "#16213a",
    ctaText: "#e7ecf6",
    thumbBg: "#0f1626",
    shadow: "8px 8px 0 #e0a270",
    shadowSm: "4px 4px 0 #24304a",
    statusIdle: "#6b7891",
    statusIdleBg: "#121a2c",
    statusIdleText: "#93a0b8",
    statusActive: "#9db4f0",
    statusActiveBg: "rgba(157, 180, 240, 0.12)",
    statusActiveText: "#c9d6f7",
    statusDone: "#7fd1a0",
    statusDoneBg: "rgba(127, 209, 160, 0.12)",
    statusDoneText: "#a8e2bf",
    statusLate: "#f2c46d",
    statusLateBg: "rgba(242, 196, 109, 0.12)",
    statusLateText: "#f6d699",
    statusFail: "#f59a8f",
    statusFailBg: "rgba(245, 154, 143, 0.12)",
    statusFailText: "#f8bcb4",
    statusRetry: "#e0a270",
    statusRetryBg: "rgba(224, 162, 112, 0.12)",
    statusRetryText: "#ebc29f",
    chart1: "#9db4f0",
    chart2: "#e0a270",
    chart3: "#7fd1a0",
    chart4: "#7fb3d5",
    chart5: "#c99cc4",
  },
} as const;

export type ColorToken = keyof typeof colors.light;

export const typography = {
  fontBody: "var(--font-inter), system-ui, -apple-system, 'Segoe UI', sans-serif",
  fontHeading: "var(--font-space-grotesk), var(--font-inter), system-ui, -apple-system, 'Segoe UI', sans-serif",
  fontMono: "var(--font-jetbrains-mono), ui-monospace, SFMono-Regular, Menlo, monospace",
  /** rem sizes */
  size: {
    xs: "0.75rem",
    sm: "0.875rem",
    md: "1rem",
    lg: "1.1875rem",
    xl: "1.5rem",
    "2xl": "2rem",
    "3xl": "2.75rem",
    "4xl": "3.5rem",
    "5xl": "4.75rem",
  },
  weight: { regular: 400, semibold: 600, bold: 700 },
  lineHeight: { tight: 1.08, snug: 1.3, body: 1.55 },
  letterSpacing: { tight: "-0.02em", normal: "0", eyebrow: "0.06em" },
} as const;

/** 4px base. Use the keys (MUI spacing unit = 4px), e.g. sx={{ p: 4 }} = 16px. */
export const spacingUnit = 4;
export const space = { 0: 0, 1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 24, 8: 32, 10: 40, 12: 48, 14: 56, 16: 64, 20: 80, 22: 88 } as const;

export const radius = { sm: 4, md: 6, lg: 8, xl: 12, full: 9999 } as const;

export const layout = {
  containerMax: 1160,
  gutter: 24,
  sectionY: { mobile: 56, desktop: 72 },
  navHeight: 64,
} as const;

export const breakpoints = { xs: 0, sm: 600, md: 900, lg: 1200, xl: 1536 } as const;

export const motion = {
  fast: "120ms",
  base: "200ms",
  slow: "320ms",
  easing: "cubic-bezier(0.2, 0, 0, 1)",
} as const;

/** Build the `--ds-*` CSS variables for one color scheme. */
export function cssVars(scheme: keyof typeof colors): string {
  const toKebab = (s: string) => s.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);
  return Object.entries(colors[scheme])
    .map(([k, v]) => `--ds-${toKebab(k)}:${v};`)
    .join("");
}

/** Reference a color token from CSS/sx, e.g. ds("textMuted") -> "var(--ds-text-muted)". */
export function ds(token: ColorToken): string {
  return `var(--ds-${token.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)})`;
}
