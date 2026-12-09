// Colour helper used by the demo pages and the case study block.
// It points at the design tokens (`--ds-*`, see src/design/tokens.ts),
// so these pages follow the version 3 look and dark mode.
// New code should use `ds()` from "@/design/tokens" instead.

const ds = (t: string) => `var(--ds-${t})`;

export const colorCombos = {
  button: {
    primary: { background: ds("primary"), text: ds("on-primary"), hover: ds("primary-hover") },
    secondary: { background: ds("primary-soft"), text: ds("primary"), hover: ds("surface-alt") },
    success: { background: ds("success"), text: ds("on-primary"), hover: ds("success") },
    warning: { background: ds("warning"), text: ds("on-primary"), hover: ds("warning") },
    error: { background: ds("danger"), text: ds("on-primary"), hover: ds("danger") },
    info: { background: ds("primary"), text: ds("on-primary"), hover: ds("primary-hover") },
    github: { background: ds("text"), text: ds("bg"), hover: ds("text") },
  },

  icon: {
    primary: ds("primary"),
    secondary: ds("text-muted"),
    accent: ds("highlight"),
    linkedin: ds("primary"),
    email: ds("highlight"),
    github: ds("text"),
  },

  text: {
    primary: ds("text"),
    secondary_1: ds("text-muted"),
    secondary_2: ds("bg"),
    muted: ds("text-muted"),
    extraLight: ds("bg"),
    light: ds("text-muted"),
    dark: ds("text"),
    title: ds("text"),
    link: ds("primary"),
  },

  text_outline: ds("text"),

  background: {
    primary: ds("surface"),
    secondary: ds("surface-alt"),
    accent: ds("primary-soft"),
    section: ds("band"),
  },

  border: {
    light: ds("border"),
    medium: ds("border"),
    dark: ds("ink"),
  },

  card: {
    background: ds("surface"),
    border: ds("border"),
    shadow: ds("border"),
  },

  gallery: {
    background: ds("surface-alt"),
    cardBackground: ds("surface"),
    cardBorder: ds("border"),
    iconColor: ds("highlight"),
  },
};
