import React from "react";
import { ArrowUp } from "lucide-react";
import { t } from "../lib/theme.js";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer style={{ padding: "36px 0", borderTop: "1px solid var(--line)", background: "var(--bg)" }}>
      <div
        className="container"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 16,
        }}
      >
        <div className="font-mono" style={{ fontSize: 11.5, color: t.inkDim }}>
          © 2026 Parthibakannan S
        </div>

        <div className="font-mono hide-mobile" style={{ fontSize: 11.5, color: t.inkMuted }}>
          Designed &amp; Engineered by Parthibakannan S · Chennai, India
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="font-mono"
          style={{
            fontSize: 11.5,
            color: t.ink,
            background: "transparent",
            border: "none",
            cursor: "pointer",
            display: "inline-flex",
            alignItems: "center",
            gap: 4,
            padding: 0,
            fontFamily: "inherit",
          }}
        >
          Back to top <ArrowUp size={12} />
        </button>
      </div>
    </footer>
  );
}
