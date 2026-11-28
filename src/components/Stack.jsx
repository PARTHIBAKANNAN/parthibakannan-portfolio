import React from "react";
import { ShieldCheck, Zap, BrainCircuit, Server } from "lucide-react";
import { t } from "../lib/theme.js";
import { Reveal } from "./Reveal.jsx";
import { stackMatrix, engineeringTenets } from "../data/content.js";

const TICKER_ITEMS = [
  "✦ ENTERPRISE GEN AI & HYBRID RAG",
  "✦ ALICE BLUE WEBSOCKETS < 10MS",
  "✦ AZURE AI SEARCH & OPENAI",
  "✦ BLACK-SCHOLES GREEKS ENGINE",
  "✦ ZERO CREDENTIAL LEAKAGE",
  "✦ 10,00,000+ CONTRACT EMBEDDINGS",
  "✦ DUOLINGO OBSIDIAN LEAGUE 447+ DAYS",
  "✦ 44 QUANT STRATEGY MODELS",
  "✦ CLAUDE CERTIFIED ARCHITECT",
  "✦ FASTAPI & PYQT6 HUD",
  "✦ MEDIAN CLIENT LATENCY < 10MS",
  "✦ HACKERRANK 5-STAR GOLD SQL",
  "✦ DISTRIBUTED .NET SYSTEMS",
];

export function Stack() {
  const fullTrack = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <section id="skills" className="section grid-bg">
      <div className="container">
        
        {/* Section Header */}
        <Reveal>
          <div style={{ marginBottom: 32, maxWidth: 840 }}>
            <div className="section-eyebrow" style={{ marginBottom: 12 }}>
              08 · Engineering Capabilities &amp; Technical Matrix
            </div>
            <h2
              className="font-display"
              style={{
                fontSize: "clamp(28px, 3.4vw, 42px)",
                fontWeight: 700,
                color: t.ink,
                margin: "0 0 14px",
                lineHeight: 1.12,
                letterSpacing: "-0.03em",
              }}
            >
              Architectural disciplines &amp;{" "}
              <span className="font-serif" style={{ color: t.cobalt, fontWeight: 400 }}>
                technical matrix.
              </span>
            </h2>
            <p style={{ fontSize: 15.5, lineHeight: 1.55, color: t.inkMuted, margin: 0, maxWidth: 680 }}>
              Practical, production-tested execution across enterprise Generative AI pipelines, low-latency financial sockets, distributed backends, and strict verification. Every capability is verified and visible at a glance.
            </p>
          </div>
        </Reveal>

        {/* Minimalist High-Impact Numbers Strip (Supertibs Signature Metric Bar) */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 20,
            padding: "24px 0",
            borderTop: "1px solid var(--line)",
            borderBottom: "1px solid var(--line)",
            marginBottom: 28,
          }}
        >
          <div>
            <div className="font-display" style={{ fontSize: "clamp(32px, 3.6vw, 44px)", fontWeight: 800, color: t.ink, lineHeight: 1 }}>
              10L+
            </div>
            <div className="font-mono" style={{ fontSize: 10.5, color: t.inkMuted, textTransform: "uppercase", letterSpacing: "0.1em", marginTop: 6 }}>
              Enterprise Contracts Indexed
            </div>
          </div>

          <div>
            <div className="font-display" style={{ fontSize: "clamp(32px, 3.6vw, 44px)", fontWeight: 800, color: t.ink, lineHeight: 1 }}>
              &lt; 10ms
            </div>
            <div className="font-mono" style={{ fontSize: 10.5, color: t.inkMuted, textTransform: "uppercase", letterSpacing: "0.1em", marginTop: 6 }}>
              Alice Blue WebSocket Latency
            </div>
          </div>

          <div>
            <div className="font-display" style={{ fontSize: "clamp(32px, 3.6vw, 44px)", fontWeight: 800, color: t.ink, lineHeight: 1 }}>
              447+
            </div>
            <div className="font-mono" style={{ fontSize: 10.5, color: t.inkMuted, textTransform: "uppercase", letterSpacing: "0.1em", marginTop: 6 }}>
              Continuous Discipline Days
            </div>
          </div>

          <div>
            <div className="font-display" style={{ fontSize: "clamp(32px, 3.6vw, 44px)", fontWeight: 800, color: t.ink, lineHeight: 1 }}>
              4×
            </div>
            <div className="font-mono" style={{ fontSize: 10.5, color: t.inkMuted, textTransform: "uppercase", letterSpacing: "0.1em", marginTop: 6 }}>
              Certified AI &amp; Cloud Credentials
            </div>
          </div>
        </div>

        {/* Continuous Animated Electric Lime Marquee Strip */}
        <div
          style={{
            background: "#D9F99D",
            color: "#1E293B",
            padding: "10px 0",
            borderRadius: 4,
            overflow: "hidden",
            marginBottom: 36,
          }}
        >
          <div className="animate-marquee" style={{ display: "flex", gap: 28 }}>
            {fullTrack.map((item, i) => (
              <span
                key={i}
                className="font-mono"
                style={{ fontSize: 11.5, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", whiteSpace: "nowrap" }}
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* All-In-One Technical Matrix Grid (At-A-Glance: Zero Hidden Tabs) */}
        <div style={{ marginBottom: 36 }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
              gap: 18,
            }}
          >
            {stackMatrix.map((item, idx) => (
              <div
                key={item.domain}
                className="editorial-card"
                style={{
                  padding: "22px 24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div
                    className="font-mono"
                    style={{
                      fontSize: 10.5,
                      color: t.cobalt,
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.12em",
                      marginBottom: 6,
                    }}
                  >
                    Domain 0{idx + 1}
                  </div>
                  <h3
                    className="font-display"
                    style={{
                      fontSize: 17,
                      fontWeight: 700,
                      color: t.ink,
                      margin: "0 0 6px",
                      lineHeight: 1.25,
                    }}
                  >
                    {item.domain.replace(/^\d+\.\s*/, "")}
                  </h3>
                  <p style={{ fontSize: 13, color: t.inkMuted, margin: "0 0 16px", lineHeight: 1.5 }}>
                    {item.description}
                  </p>
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: "auto" }}>
                  {item.skills.map((skill) => (
                    <span key={skill} className="chip" style={{ fontSize: 11, padding: "4px 9px" }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4 Architectural Engineering Tenets */}
        <div style={{ borderTop: "1px solid var(--line)", paddingTop: 32 }}>
          <div className="font-mono" style={{ fontSize: 10.5, color: t.inkDim, textTransform: "uppercase", letterSpacing: "0.14em", fontWeight: 700, marginBottom: 18 }}>
            Core Architectural Tenets
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
            {engineeringTenets.map((tenet) => {
              const Icon = tenet.icon;
              return (
                <div
                  key={tenet.title}
                  className="editorial-card"
                  style={{
                    padding: "20px 18px",
                    borderLeft: `2px solid ${t.cobalt}`,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                    <Icon size={16} color={t.cobalt} />
                    <h4 className="font-display" style={{ fontSize: 14.5, fontWeight: 700, color: t.ink, margin: 0 }}>
                      {tenet.title}
                    </h4>
                  </div>
                  <p style={{ fontSize: 12.5, color: t.inkMuted, lineHeight: 1.55, margin: 0 }}>
                    {tenet.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
