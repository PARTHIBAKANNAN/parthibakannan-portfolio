import React from "react";
import { Trophy, Flame } from "lucide-react";
import { t } from "../lib/theme.js";
import { Reveal } from "./Reveal.jsx";
import { awards, duolingoStats } from "../data/content.js";

export function Achievements() {
  return (
    <section id="achievements" className="section grid-bg">
      <div className="container">
        
        {/* Section Header */}
        <Reveal>
          <div style={{ marginBottom: 40, maxWidth: 840 }}>
            <div className="section-eyebrow" style={{ marginBottom: 14 }}>
              06 · Honors &amp; Daily Cognitive Discipline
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
              Recognized for impact,{" "}
              <span className="font-serif" style={{ color: t.amber, fontWeight: 400 }}>
                grounded in discipline.
              </span>
            </h2>
          </div>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "1.15fr 0.85fr", gap: 24 }} className="proj-grid">
          
          {/* Cognizant Global ADM Star Award Spotlight */}
          {awards.map((a) => (
            <Reveal key={a.title}>
              <div
                className="editorial-card"
                style={{
                  padding: "36px 30px",
                  height: "100%",
                  borderLeft: `3px solid ${t.amber}`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 4,
                      background: "rgba(217, 119, 6, 0.1)",
                      border: "1px solid rgba(217, 119, 6, 0.25)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: t.amber,
                      flexShrink: 0,
                    }}
                  >
                    <Trophy size={24} />
                  </div>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                      <h3 className="font-display" style={{ fontSize: 21, fontWeight: 700, color: t.ink, margin: 0 }}>
                        {a.title}
                      </h3>
                      <span className="chip" style={{ background: "rgba(217, 119, 6, 0.12)", color: t.amber, borderColor: "rgba(217, 119, 6, 0.25)" }}>
                        {a.category}
                      </span>
                    </div>
                    <div className="font-mono" style={{ fontSize: 12, color: t.inkMuted, marginTop: 4 }}>
                      {a.org} · {a.year}
                    </div>
                  </div>
                </div>

                <p style={{ fontSize: 15, lineHeight: 1.6, color: t.inkSoft, margin: "0 0 24px" }}>
                  {a.blurb}
                </p>

                <div
                  className="font-mono"
                  style={{
                    fontSize: 12,
                    color: t.inkMuted,
                    paddingTop: 18,
                    borderTop: "1px solid var(--line)",
                  }}
                >
                  Presented by: <strong style={{ color: t.ink }}>{a.presenter}</strong>
                </div>
              </div>
            </Reveal>
          ))}

          {/* Verified Duolingo Profile Card (Live profile parthi07) */}
          <Reveal delay={80}>
            <div
              className="editorial-card"
              style={{
                padding: "36px 30px",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                borderLeft: `3px solid ${t.coral}`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 4,
                    background: "rgba(244, 63, 94, 0.1)",
                    border: "1px solid rgba(244, 63, 94, 0.25)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: t.coral,
                    flexShrink: 0,
                  }}
                >
                  <Flame size={24} />
                </div>
                <div>
                  <h3 className="font-display" style={{ fontSize: 21, fontWeight: 700, color: t.ink, margin: 0 }}>
                    {duolingoStats.streak}
                  </h3>
                  <div className="font-mono" style={{ fontSize: 12, color: t.coral, fontWeight: 600, marginTop: 4 }}>
                    {duolingoStats.league} · {duolingoStats.totalXp} ({duolingoStats.gems})
                  </div>
                </div>
              </div>

              <p style={{ fontSize: 14, lineHeight: 1.55, color: t.inkMuted, margin: "0 0 18px" }}>
                Daily neural habit training and multi-domain cognitive discipline across 5 continuous learning tracks:
              </p>

              {/* Multi-Discipline Chips Grid */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 20 }}>
                {duolingoStats.disciplines.map((d) => (
                  <div
                    key={d.name}
                    style={{
                      background: "var(--surface-to)",
                      border: "1px solid var(--surface-border)",
                      padding: "8px 12px",
                      borderRadius: 4,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <span style={{ fontSize: 13, color: t.ink, display: "flex", alignItems: "center", gap: 6 }}>
                      <span>{d.icon}</span> {d.name}
                    </span>
                    <span className="font-mono" style={{ fontSize: 11, color: t.inkMuted, fontWeight: 600 }}>
                      {d.xp.split(" ")[0]}
                    </span>
                  </div>
                ))}
              </div>

              <div
                style={{
                  marginTop: "auto",
                  paddingTop: 16,
                  borderTop: "1px solid var(--line)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span className="font-mono" style={{ fontSize: 11, color: t.inkDim, textTransform: "uppercase" }}>
                  Verified Handle
                </span>
                <span className="font-mono" style={{ fontSize: 12, fontWeight: 600, color: t.ink }}>
                  duolingo.com/profile/parthi07
                </span>
              </div>
            </div>
          </Reveal>

        </div>

      </div>
    </section>
  );
}
