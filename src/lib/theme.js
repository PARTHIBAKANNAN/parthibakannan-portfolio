// ─────────────────────────────────────────────────────────────────────────
// DESIGN TOKENS — Editorial & Architectural System
// Inspired by Swiss high-contrast typography & architectural grid drafting.
// ─────────────────────────────────────────────────────────────────────────
export const t = {
  bg: "var(--bg)",
  bgAlt: "var(--bg-alt)",
  ink: "var(--ink)",
  inkSoft: "var(--ink-soft)",
  inkMuted: "var(--ink-muted)",
  inkDim: "var(--ink-dim)",
  line: "var(--line)",
  gridLine: "var(--grid-line)",

  // Refined accents (used intentionally, never muddy)
  cobalt: "#3B82F6",
  cobaltDeep: "#1D4ED8",
  iris: "#6366F1",
  irisBright: "#818CF8",
  irisDeep: "#4338CA",
  aurora: "#0D9488",
  auroraBright: "#14B8A6",
  amber: "#D97706",
  amberBright: "#F59E0B",
  signalLime: "#84CC16",
  coral: "#F43F5E",
  success: "#10B981",

  // Fixed dark surface (for code / terminal previews)
  dark: "#090A0F",
  darkText: "#F4F4F5",
  darkSoft: "#A1A1AA",
  darkMuted: "#71717A",
};

export const cssThemeBlock = `
:root[data-theme="light"] {
  --bg: #FAFAFA;
  --bg-alt: #F4F4F5;
  --ink: #09090B;
  --ink-soft: #27272A;
  --ink-muted: #52525B;
  --ink-dim: #A1A1AA;
  --line: rgba(0, 0, 0, 0.08);
  --grid-line: rgba(0, 0, 0, 0.045);

  --nav-bg-scrolled: rgba(250, 250, 250, 0.82);
  --surface-from: #FFFFFF;
  --surface-to: #FAFAFA;
  --surface-strong-from: #FFFFFF;
  --surface-strong-to: #F4F4F5;
  --surface-border: rgba(0, 0, 0, 0.08);
  --surface-border-strong: rgba(0, 0, 0, 0.12);
  --surface-sheen: rgba(255, 255, 255, 0.9);

  --chip-bg: rgba(0, 0, 0, 0.04);
  --chip-border: rgba(0, 0, 0, 0.08);
  --chip-text: #27272A;

  --btn-primary-bg: #09090B;
  --btn-primary-text: #FFFFFF;
  --btn-primary-hover: #18181B;

  --ghost-bg: #FFFFFF;
  --ghost-border: rgba(0, 0, 0, 0.12);
  --ghost-hover-bg: #F4F4F5;

  --scrollbar-thumb: rgba(0, 0, 0, 0.2);
  --scrollbar-thumb-hover: rgba(0, 0, 0, 0.35);

  color-scheme: light;
}

:root[data-theme="dark"] {
  --bg: #090A0F;
  --bg-alt: #11131B;
  --ink: #F4F4F5;
  --ink-soft: #D4D4D8;
  --ink-muted: #A1A1AA;
  --ink-dim: #71717A;
  --line: rgba(255, 255, 255, 0.08);
  --grid-line: rgba(255, 255, 255, 0.045);

  --nav-bg-scrolled: rgba(9, 10, 15, 0.82);
  --surface-from: #11131B;
  --surface-to: #0D0F17;
  --surface-strong-from: #151822;
  --surface-strong-to: #0F1118;
  --surface-border: rgba(255, 255, 255, 0.08);
  --surface-border-strong: rgba(255, 255, 255, 0.14);
  --surface-sheen: rgba(255, 255, 255, 0.04);

  --chip-bg: rgba(255, 255, 255, 0.05);
  --chip-border: rgba(255, 255, 255, 0.1);
  --chip-text: #D4D4D8;

  --btn-primary-bg: #F4F4F5;
  --btn-primary-text: #09090B;
  --btn-primary-hover: #FFFFFF;

  --ghost-bg: rgba(255, 255, 255, 0.04);
  --ghost-border: rgba(255, 255, 255, 0.12);
  --ghost-hover-bg: rgba(255, 255, 255, 0.08);

  --scrollbar-thumb: rgba(255, 255, 255, 0.2);
  --scrollbar-thumb-hover: rgba(255, 255, 255, 0.35);

  color-scheme: dark;
}
`;
