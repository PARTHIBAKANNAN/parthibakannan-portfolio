import React from "react";
import { Sun, Moon } from "lucide-react";
import { t } from "../lib/theme.js";
import { useThemeToggle } from "../lib/useThemeToggle.js";

export function ThemeToggle({ compact = false }) {
  const [theme, toggle] = useThemeToggle();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      style={{
        width: compact ? 36 : 34,
        height: compact ? 36 : 34,
        borderRadius: 4,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        background: "var(--surface-from)",
        border: "1px solid var(--surface-border-strong)",
        color: t.inkMuted,
        cursor: "pointer",
        flexShrink: 0,
        position: "relative",
        overflow: "hidden",
        transition: "all 0.18s cubic-bezier(0.16, 1, 0.3, 1)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.color = t.ink;
        e.currentTarget.style.borderColor = t.ink;
        e.currentTarget.style.background = "var(--surface-to)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.color = t.inkMuted;
        e.currentTarget.style.borderColor = "var(--surface-border-strong)";
        e.currentTarget.style.background = "var(--surface-from)";
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
          transform: isDark ? "scale(1)" : "scale(1.02)",
        }}
      >
        {isDark ? (
          <Sun size={15} strokeWidth={2} />
        ) : (
          <Moon size={15} strokeWidth={2} />
        )}
      </div>
    </button>
  );
}
