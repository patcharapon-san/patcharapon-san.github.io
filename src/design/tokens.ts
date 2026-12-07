/**
 * Design tokens: the single source of truth for the site's look.
 *
 * Light = "Look A · Clean & trustworthy" (default).
 * Dark  = "Look B · Dark & technical" (dark mode).
 *
 * Change a value here and every page and component follows.
 * Colors reach MUI through `src/design/theme.ts` (as CSS variables `--mui-palette-*`)
 * and reach plain CSS / Tailwind through `--ds-*` variables written by `TokenStyles`.
 */

export const colors = {
  light: {
    bg: "#ffffff",
    surface: "#ffffff",
    surfaceAlt: "#f5f7fb",
    text: "#0f172a",
    textMuted: "#5b6476",
    border: "#e3e8f0",
    primary: "#2563eb",
    primaryHover: "#1d4ed8",
    primarySoft: "#e8efff",
    onPrimary: "#ffffff",
    success: "#16a34a",
    warning: "#d97706",
    danger: "#dc2626",
    heroBg: "linear-gradient(180deg, #f5f8ff 0%, #ffffff 100%)",
    ctaBg: "#0f172a",
    ctaText: "#ffffff",
    thumbBg: "linear-gradient(135deg, #eef3ff, #f8fafc)",
    shadow: "0 20px 50px -20px rgba(15, 23, 42, 0.25)",
  },
  dark: {
    bg: "#0b0f14",
    surface: "#121821",
    surfaceAlt: "#0e141c",
    text: "#e6edf3",
    textMuted: "#8b98a8",
    border: "#223040",
    primary: "#2dd4bf",
    primaryHover: "#5eead4",
    primarySoft: "rgba(45, 212, 191, 0.12)",
    onPrimary: "#04201c",
    success: "#a3e635",
    warning: "#fbbf24",
    danger: "#f87171",
    heroBg: "radial-gradient(ellipse at 80% 0%, rgba(45, 212, 191, 0.14), transparent 55%), #0b0f14",
    ctaBg: "linear-gradient(135deg, #0f2a2a, #0b0f14)",
    ctaText: "#e6edf3",
    thumbBg:
      "repeating-linear-gradient(0deg, transparent 0 23px, #1a2430 23px 24px), repeating-linear-gradient(90deg, #10161e 0 23px, #1a2430 23px 24px)",
    shadow: "0 0 0 1px rgba(45, 212, 191, 0.15), 0 30px 60px -25px rgba(0, 0, 0, 0.8)",
  },
} as const;

export type ColorToken = keyof typeof colors.light;

export const typography = {
  fontBody: "var(--font-inter), system-ui, -apple-system, 'Segoe UI', sans-serif",
  fontHeading: "var(--font-inter), system-ui, -apple-system, 'Segoe UI', sans-serif",
  fontMono: "var(--font-jetbrains-mono), ui-monospace, SFMono-Regular, Menlo, monospace",
  /** rem sizes */
  size: {
    xs: "0.75rem",
    sm: "0.875rem",
    md: "1rem",
    lg: "1.1875rem",
    xl: "1.5rem",
    "2xl": "2rem",
    "3xl": "2.25rem",
    "4xl": "3rem",
    "5xl": "3.625rem",
  },
  weight: { regular: 400, semibold: 600, bold: 700 },
  lineHeight: { tight: 1.08, snug: 1.3, body: 1.55 },
  letterSpacing: { tight: "-0.02em", normal: "0", eyebrow: "0.08em" },
} as const;

/** 4px base. Use the keys (MUI spacing unit = 4px), e.g. sx={{ p: 4 }} = 16px. */
export const spacingUnit = 4;
export const space = { 0: 0, 1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 24, 8: 32, 10: 40, 12: 48, 14: 56, 16: 64, 20: 80, 22: 88 } as const;

export const radius = { sm: 6, md: 10, lg: 15, xl: 20, full: 9999 } as const;

export const layout = {
  containerMax: 1160,
  gutter: 24,
  sectionY: { mobile: 56, desktop: 80 },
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
