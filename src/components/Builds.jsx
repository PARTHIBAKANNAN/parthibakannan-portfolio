import React, { useState } from "react";
import { Github, ArrowUpRight, ExternalLink, Bot, Heart, Bike, Hand, CheckCircle2 } from "lucide-react";
import { t } from "../lib/theme.js";
import { Reveal } from "./Reveal.jsx";
import { hackathonWork } from "../data/projects.js";

export function Builds() {
  const [selectedId, setSelectedId] = useState(hackathonWork[0].id);
  const activeProject = hackathonWork.find((p) => p.id === selectedId) || hackathonWork[0];

  return (
    <section id="builds" className="section grid-bg">
      <div className="container">
        
        {/* Section Header */}
        <Reveal>
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              marginBottom: 36,
              flexWrap: "wrap",
              gap: 20,
            }}
          >
            <div>
              <div className="section-eyebrow" style={{ marginBottom: 14 }}>
                03 · Built &amp; Shipped · Independent AI Systems
              </div>
              <h2
                className="font-display"
                style={{
                  fontSize: "clamp(30px, 3.8vw, 46px)",
                  fontWeight: 700,
                  color: t.ink,
                  margin: 0,
                  lineHeight: 1.12,
                  letterSpacing: "-0.03em",
                }}
              >
                Products I didn't just design —{" "}
                <span className="font-serif" style={{ color: t.coral, fontWeight: 400 }}>
                  I shipped.
                </span>
              </h2>
            </div>

            <a
              href="https://github.com/PARTHIBAKANNAN?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono hide-mobile"
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: t.ink,
                display: "inline-flex",
                alignItems: "center",
                gap: 4,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
              }}
            >
              All Repositories <ArrowUpRight size={14} />
            </a>
          </div>
        </Reveal>

        {/* Compact At-A-Glance Master-Detail Layout */}
        <div style={{ display: "grid", gridTemplateColumns: "300px 1fr", gap: 24, alignItems: "start" }} className="proj-grid">
          
          {/* Left Index Nav Menu */}
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {hackathonWork.map((project, idx) => {
              const isSelected = project.id === selectedId;
              const Icon = project.icon;
              return (
                <button
                  key={project.id}
                  onClick={() => setSelectedId(project.id)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "16px 18px",
                    borderRadius: 4,
                    background: isSelected ? "var(--btn-primary-bg)" : "var(--surface-from)",
                    color: isSelected ? "var(--btn-primary-text)" : "var(--ink)",
                    border: isSelected ? "1px solid var(--ink)" : "1px solid var(--surface-border)",
                    textAlign: "left",
                    cursor: "pointer",
                    transition: "all 0.18s cubic-bezier(0.16, 1, 0.3, 1)",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div
                      style={{
                        width: 30,
                        height: 30,
                        borderRadius: 4,
                        background: isSelected ? "rgba(255,255,255,0.15)" : "var(--surface-to)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: isSelected ? "#FFFFFF" : t.cobalt,
                      }}
                    >
                      <Icon size={15} />
                    </div>
                    <div>
                      <div className="font-display" style={{ fontSize: 14.5, fontWeight: 700, lineHeight: 1.2 }}>
                        {project.title}
                      </div>
                      <div className="font-mono" style={{ fontSize: 10, opacity: isSelected ? 0.8 : 0.6, marginTop: 2 }}>
                        0{idx + 1} · {project.status.split("·")[0].trim()}
                      </div>
                    </div>
                  </div>

                  <ArrowUpRight size={13} style={{ opacity: isSelected ? 1 : 0.3 }} />
                </button>
              );
            })}
          </div>

          {/* Right Featured Exhibition Dossier (Compact: Zero Nested Scrolling) */}
          <div className="window-mockup" style={{ padding: 0 }}>
            
            {/* Dossier Header Chrome */}
            <div
              style={{
                padding: "12px 22px",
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
                <span className="font-mono" style={{ fontSize: 10.5, fontWeight: 700, color: t.inkDim }}>
                  SPECIFICATION
                </span>
                <span style={{ color: "var(--line)" }}>/</span>
                <span className="font-mono" style={{ fontSize: 11, color: t.ink, fontWeight: 600 }}>
                  {activeProject.id}
                </span>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span
                  className="chip"
                  style={{
                    background: activeProject.liveUrl ? "rgba(16, 185, 129, 0.12)" : "rgba(99, 102, 241, 0.12)",
                    color: activeProject.liveUrl ? "#059669" : t.cobalt,
                    borderColor: activeProject.liveUrl ? "rgba(16, 185, 129, 0.25)" : "rgba(99, 102, 241, 0.25)",
                    fontSize: 10.5,
                  }}
                >
                  ● {activeProject.status}
                </span>

                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                    style={{ padding: "6px 12px", fontSize: 11.5 }}
                  >
                    Launch App <ExternalLink size={12} />
                  </a>
                )}

                {activeProject.github && (
                  <a
                    href={activeProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost"
                    style={{ padding: "6px 10px", fontSize: 11.5 }}
                  >
                    <Github size={13} /> Code <ArrowUpRight size={11} />
                  </a>
                )}
              </div>
            </div>

            {/* Dossier Body */}
            <div style={{ padding: "26px 26px" }}>
              
              <div style={{ marginBottom: 18 }}>
                <h3 className="font-display" style={{ fontSize: 24, fontWeight: 800, color: t.ink, margin: "0 0 4px" }}>
                  {activeProject.title}
                </h3>
                <div className="font-mono" style={{ fontSize: 11.5, color: t.cobalt, fontWeight: 600 }}>
                  {activeProject.subtitle}
                </div>
              </div>

              {/* Concept & Business Problem Compact Grid */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }} className="proj-grid">
                <div style={{ background: "var(--surface-to)", border: "1px solid var(--surface-border)", borderRadius: 4, padding: "14px 16px" }}>
                  <div className="font-mono" style={{ fontSize: 10, color: t.inkDim, textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700, marginBottom: 6 }}>
                    01 · Core Product Concept
                  </div>
                  <p style={{ fontSize: 13, color: t.inkSoft, lineHeight: 1.5, margin: 0 }}>
                    {activeProject.concept}
                  </p>
                </div>

                <div style={{ background: "var(--surface-to)", border: "1px solid var(--surface-border)", borderRadius: 4, padding: "14px 16px" }}>
                  <div className="font-mono" style={{ fontSize: 10, color: t.inkDim, textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700, marginBottom: 6 }}>
                    02 · Real-World Business Problem
                  </div>
                  <p style={{ fontSize: 13, color: t.inkSoft, lineHeight: 1.5, margin: 0 }}>
                    {activeProject.businessProblem}
                  </p>
                </div>
              </div>

              {/* Engineering Highlights */}
              <div style={{ marginBottom: 20 }}>
                <div className="font-mono" style={{ fontSize: 10.5, color: t.inkDim, textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700, marginBottom: 10 }}>
                  Applied Engineering &amp; Architectural Techniques
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {activeProject.highlights.map((hl, idx) => (
                    <div key={idx} style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                      <CheckCircle2 size={14} color={t.cobalt} style={{ flexShrink: 0, marginTop: 2 }} />
                      <span style={{ fontSize: 12.5, color: t.inkSoft, lineHeight: 1.5 }}>
                        {hl}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Matrix Chips */}
              <div>
                <div className="font-mono" style={{ fontSize: 10.5, color: t.inkDim, textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700, marginBottom: 8 }}>
                  Applied Technologies &amp; Tooling
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {activeProject.tech.map((tool) => (
                    <span key={tool} className="chip" style={{ fontSize: 10.5, padding: "3px 8px" }}>
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
