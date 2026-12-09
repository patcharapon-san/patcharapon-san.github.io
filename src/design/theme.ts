import { createTheme } from "@mui/material/styles";
import { breakpoints, colors, radius, spacingUnit, typography } from "./tokens";

/** Attribute on <html> that selects the color scheme: data-theme="light" | "dark". */
export const COLOR_SCHEME_ATTRIBUTE = "data-theme";

function palette(scheme: "light" | "dark") {
  const c = colors[scheme];
  return {
    primary: { main: c.primary, dark: c.primaryHover, contrastText: c.onPrimary },
    /** Cognac / copper highlight: eyebrows, headline accents, section numbers. */
    secondary: { main: c.highlight, contrastText: c.onPrimary },
    success: { main: c.success },
    warning: { main: c.warning },
    error: { main: c.danger },
    background: { default: c.bg, paper: c.surface },
    text: { primary: c.text, secondary: c.textMuted },
    divider: c.border,
  };
}

const theme = createTheme({
  cssVariables: { colorSchemeSelector: `[${COLOR_SCHEME_ATTRIBUTE}="%s"]` },
  colorSchemes: {
    light: { palette: palette("light") },
    dark: { palette: palette("dark") },
  },
  defaultColorScheme: "light",
  breakpoints: { values: breakpoints },
  spacing: spacingUnit,
  shape: { borderRadius: radius.md },
  typography: {
    fontFamily: typography.fontBody,
    h1: {
      fontFamily: typography.fontHeading,
      fontWeight: typography.weight.bold,
      fontSize: `clamp(2.5rem, 6vw, ${typography.size["5xl"]})`,
      lineHeight: 1.02,
      letterSpacing: "-0.035em",
    },
    h2: {
      fontFamily: typography.fontHeading,
      fontWeight: typography.weight.bold,
      fontSize: `clamp(1.75rem, 3.6vw, ${typography.size["3xl"]})`,
      lineHeight: 1.1,
      letterSpacing: "-0.025em",
    },
    h3: {
      fontFamily: typography.fontHeading,
      fontWeight: typography.weight.semibold,
      fontSize: "1.1875rem",
      lineHeight: 1.25,
    },
    body1: { fontSize: typography.size.md, lineHeight: typography.lineHeight.body },
    body2: { fontSize: typography.size.sm, lineHeight: typography.lineHeight.body },
    overline: {
      fontFamily: typography.fontMono,
      fontSize: "0.8125rem",
      letterSpacing: typography.letterSpacing.eyebrow,
      lineHeight: 1.5,
    },
    button: { textTransform: "none", fontWeight: typography.weight.semibold },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: { WebkitFontSmoothing: "antialiased" },
        "@media (prefers-reduced-motion: reduce)": {
          "*, *::before, *::after": { animationDuration: "0.01ms !important", transitionDuration: "0.01ms !important" },
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: radius.md, padding: "10px 20px", fontSize: "0.9375rem" },
        sizeSmall: { padding: "6px 14px", fontSize: "0.875rem" },
        sizeLarge: { padding: "12px 24px", fontSize: "1rem" },
      },
    },
    MuiChip: { styleOverrides: { root: { fontWeight: 600 } } },
    // Version 3: flat surfaces. Borders carry the structure, not soft drop shadows.
    MuiPaper: { defaultProps: { elevation: 0 }, styleOverrides: { root: { backgroundImage: "none" } } },
    MuiLinearProgress: { styleOverrides: { root: { borderRadius: 0 }, bar: { borderRadius: 0 } } },
    MuiTextField: { defaultProps: { fullWidth: true } },
    // Field outlines need 3:1 contrast; the decorative divider color is too faint.
    MuiOutlinedInput: {
      styleOverrides: {
        notchedOutline: { borderColor: "var(--ds-field-border)" },
      },
    },
  },
});

export default theme;
