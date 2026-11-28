import React from "react";
import { Users, GraduationCap, Mic } from "lucide-react";
import { t } from "../lib/theme.js";
import { Reveal } from "./Reveal.jsx";
import { leadership } from "../data/content.js";

const iconMap = {
  0: Users,
  1: GraduationCap,
  2: Mic,
};

export function Leadership() {
  return (
    <section id="leadership" className="section grid-bg">
      <div className="container">
        
        {/* Section Header */}
        <Reveal>
          <div style={{ marginBottom: 40, maxWidth: 840 }}>
            <div className="section-eyebrow" style={{ marginBottom: 14 }}>
              07 · Knowledge Scaling &amp; Engineering Culture
            </div>
            <h2
              className="font-display"
              style={{
                fontSize: "clamp(28px, 3.2vw, 40px)",
                fontWeight: 700,
                color: t.ink,
                margin: "0 0 16px",
                lineHeight: 1.15,
                letterSpacing: "-0.03em",
              }}
            >
              Teaching it forward:{" "}
              <span className="font-serif" style={{ color: t.cobalt, fontWeight: 400 }}>
                scaling knowledge.
              </span>
            </h2>
            <p style={{ fontSize: 16, lineHeight: 1.6, color: t.inkMuted, margin: 0, maxWidth: 680 }}>
              Sharing production lessons on agentic workflows and SQL query scaling with colleagues across Cognizant and aspiring university engineers.
            </p>
          </div>
        </Reveal>

        {/* 3-Column Architectural Leadership Strip */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 20 }}>
          {leadership.map((item, idx) => {
            const Icon = iconMap[idx] || Users;
            return (
              <Reveal key={item.title} delay={idx * 60} style={{ height: "100%" }}>
                <div
                  className="editorial-card"
                  style={{
                    padding: "28px 24px",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
                    <div
                      style={{
                        width: 42,
                        height: 42,
                        borderRadius: 4,
                        background: "var(--surface-to)",
                        border: "1px solid var(--surface-border)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: t.cobalt,
                      }}
                    >
                      <Icon size={19} />
                    </div>

                    <span
                      className="chip"
                      style={{
                        background: "rgba(59, 130, 246, 0.1)",
                        color: t.cobalt,
                        borderColor: "rgba(59, 130, 246, 0.25)",
                        fontWeight: 700,
                      }}
                    >
                      {item.stat}
                    </span>
                  </div>

                  <h3 className="font-display" style={{ fontSize: 18, fontWeight: 700, color: t.ink, margin: "0 0 4px" }}>
                    {item.title}
                  </h3>
                  <div className="font-mono" style={{ fontSize: 11, color: t.inkMuted, marginBottom: 14 }}>
                    {item.role} · {item.org}
                  </div>

                  <p style={{ fontSize: 14, color: t.inkSoft, lineHeight: 1.6, margin: 0 }}>
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

      </div>
    </section>
  );
}
