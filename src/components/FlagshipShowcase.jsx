import React, { useState } from "react";
import { ArrowUpRight, Github, ExternalLink, CheckCircle2 } from "lucide-react";
import { t } from "../lib/theme.js";
import { Reveal } from "./Reveal.jsx";
import { flagshipQuantWork } from "../data/projects.js";

export function FlagshipShowcase() {
  const [activeId, setActiveId] = useState(flagshipQuantWork[0].id);
  const project = flagshipQuantWork.find((p) => p.id === activeId) || flagshipQuantWork[0];

  return (
    <section id="systems" className="section grid-bg">
      <div className="container">
        
        {/* Section Header */}
        <Reveal>
          <div style={{ marginBottom: 36, maxWidth: 840 }}>
            <div className="section-eyebrow" style={{ marginBottom: 14 }}>
              02 · Systems &amp; Real-Time Infrastructure
            </div>
            <h2
              className="font-display"
              style={{
                fontSize: "clamp(30px, 3.6vw, 46px)",
                fontWeight: 700,
                color: t.ink,
                margin: "0 0 16px",
                lineHeight: 1.12,
                letterSpacing: "-0.03em",
              }}
            >
              High-frequency WebSockets &amp;{" "}
              <span className="font-serif" style={{ color: t.aurora, fontWeight: 400 }}>
                quant terminals.
              </span>
            </h2>
            <p style={{ fontSize: 16, lineHeight: 1.6, color: t.inkMuted, margin: 0, maxWidth: 680 }}>
              Independent trading infrastructure powered by Alice Blue sub-10ms binary WebSockets, in-memory matrix compute, and live options Greeks. Active personalized alpha platforms evolving into commercial subscription services.
            </p>
          </div>
        </Reveal>

        {/* Project Selector Tabs */}
        <div
          style={{
            display: "flex",
            gap: 12,
            marginBottom: 28,
            flexWrap: "wrap",
            borderBottom: "1px solid var(--line)",
            paddingBottom: 14,
          }}
        >
          {flagshipQuantWork.map((p, idx) => {
            const isActive = p.id === activeId;
            return (
              <button
                key={p.id}
                onClick={() => setActiveId(p.id)}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "8px 18px",
                  borderRadius: 4,
                  cursor: "pointer",
                  fontSize: 13,
                  fontWeight: isActive ? 600 : 500,
                  fontFamily: "'JetBrains Mono', monospace",
                  transition: "all 0.18s ease",
                  border: isActive ? "1px solid var(--ink)" : "1px solid var(--surface-border)",
                  background: isActive ? "var(--btn-primary-bg)" : "var(--surface-from)",
                  color: isActive ? "var(--btn-primary-text)" : "var(--ink-muted)",
                }}
              >
                <span>0{idx + 1}</span>
                <span>{p.title.split("·")[0].trim()}</span>
                <span style={{ opacity: 0.75, fontSize: 11 }}>
                  {p.id === "pulsehunter" ? "(210 Stocks · Screener)" : "(44 Strats · Options Lab)"}
                </span>
              </button>
            );
          })}
        </div>

        {/* Compact Split-View Showcase Window (At-A-Glance: Zero Nested Scrolling) */}
        <div className="window-mockup" style={{ padding: 0 }}>
          
          {/* Window Chrome Header Bar */}
          <div
            style={{
              padding: "12px 20px",
              background: "var(--surface-strong-to)",
              borderBottom: "1px solid var(--surface-border-strong)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 10,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ display: "flex", gap: 6 }}>
                <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#EF4444", opacity: 0.8 }} />
                <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#F59E0B", opacity: 0.8 }} />
                <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#10B981", opacity: 0.8 }} />
              </div>
              <span className="font-mono" style={{ fontSize: 11, color: t.inkMuted, marginLeft: 10 }}>
                {project.liveUrl}
              </span>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: t.success,
                  display: "inline-block",
                }}
              />
              <span className="font-mono" style={{ fontSize: 11, color: t.inkMuted, fontWeight: 500 }}>
                {project.id === "pulsehunter" ? "Alice Blue Binary Socket (<10ms)" : "Live Greeks Engine (Alice Blue)"}
              </span>
            </div>
          </div>

          {/* Compact 2-Column Split Body */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1.15fr",
              gap: 36,
              padding: "28px 28px",
              alignItems: "stretch",
            }}
            className="proj-grid"
          >
            {/* Left Column: Compact Visual Preview + Actions (Full Height, No Dead Space) */}
            <div style={{ display: "flex", flexDirection: "column", height: "100%", justifyContent: "space-between" }}>
              <div
                style={{
                  position: "relative",
                  borderRadius: 4,
                  overflow: "hidden",
                  border: "1px solid var(--surface-border)",
                  flex: 1,
                  minHeight: 280,
                  marginBottom: 16,
                  background: "#05070D",
                  display: "flex",
                }}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  style={{
                    width: "100%",
                    height: "100%",
                    minHeight: 280,
                    objectFit: "cover",
                    display: "block",
                    filter: "brightness(0.92) contrast(1.05)",
                  }}
                />

                <div
                  style={{
                    position: "absolute",
                    top: 12,
                    right: 12,
                    background: "rgba(9, 10, 15, 0.85)",
                    backdropFilter: "blur(8px)",
                    border: "1px solid rgba(255, 255, 255, 0.15)",
                    padding: "4px 10px",
                    borderRadius: 4,
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    fontSize: 10.5,
                    fontFamily: "'JetBrains Mono', monospace",
                    color: t.success,
                    fontWeight: 600,
                  }}
                >
                  <span style={{ width: 5, height: 5, borderRadius: "50%", background: t.success }} />
                  {project.status.split("·")[0].trim()}
                </div>
              </div>

              {/* Action Buttons Directly Under Preview (Aligned to Bottom Baseline) */}
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: "auto" }}>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  style={{ flex: 1, justifyContent: "center", padding: "10px 18px", fontSize: 13 }}
                >
                  Launch Live Terminal <ArrowUpRight size={14} />
                </a>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost"
                  style={{ padding: "10px 16px", fontSize: 13 }}
                >
                  <Github size={14} /> Source Code <ArrowUpRight size={13} />
                </a>
              </div>
            </div>

            {/* Right Column: Specification Dossier */}
            <div>
              <div className="font-mono" style={{ fontSize: 10.5, color: t.cobalt, textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 700, marginBottom: 6 }}>
                {project.eyebrow}
              </div>
              <h3 className="font-display" style={{ fontSize: 24, fontWeight: 700, color: t.ink, margin: "0 0 10px" }}>
                {project.title}
              </h3>
              <p style={{ fontSize: 14, color: t.inkMuted, lineHeight: 1.55, margin: "0 0 20px" }}>
                {project.tagline}
              </p>

              {/* 2x2 Metric Grid */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 10,
                  marginBottom: 20,
                }}
              >
                {project.metrics.map((m) => (
                  <div
                    key={m.label}
                    style={{
                      background: "var(--surface-to)",
                      border: "1px solid var(--surface-border)",
                      padding: "10px 14px",
                      borderRadius: 4,
                    }}
                  >
                    <div className="font-mono" style={{ fontSize: 10, color: t.inkDim, textTransform: "uppercase", letterSpacing: "0.08em" }}>
                      {m.label}
                    </div>
                    <div className="font-display" style={{ fontSize: 14.5, fontWeight: 700, color: t.ink, marginTop: 2 }}>
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Problem & Approach Summary */}
              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
                <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                  <CheckCircle2 size={15} color={t.cobalt} style={{ flexShrink: 0, marginTop: 3 }} />
                  <span style={{ fontSize: 13, color: t.inkSoft, lineHeight: 1.5 }}>
                    <strong>Market Challenge:</strong> {project.problem}
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                  <CheckCircle2 size={15} color={t.cobalt} style={{ flexShrink: 0, marginTop: 3 }} />
                  <span style={{ fontSize: 13, color: t.inkSoft, lineHeight: 1.5 }}>
                    <strong>Architecture:</strong> {project.approach}
                  </span>
                </div>
              </div>

              {/* Applied Technologies */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {project.tech.map((tool) => (
                  <span key={tool} className="chip" style={{ fontSize: 10.5, padding: "3px 8px" }}>
                    {tool}
                  </span>
                ))}
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
