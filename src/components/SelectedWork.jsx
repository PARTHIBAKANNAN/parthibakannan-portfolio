import React, { useState } from "react";
import { ArrowUpRight, CheckCircle2, ChevronLeft, ChevronRight, FileSearch, MessageCircle, Diff, Code2 } from "lucide-react";
import { t } from "../lib/theme.js";
import { Reveal } from "./Reveal.jsx";
import { productionWork } from "../data/projects.js";

const ICONS = [FileSearch, MessageCircle, Diff, Code2];

const WORKFLOWS = [
  "PDF/DOCX Parsing → text-embedding-3 → Azure AI Search (BM25 + Vector) → Top-K Reranking → Grounded Source Delivery",
  "Natural Language Query → Top-K Passage Retrieval → Bounded Context Assembly → GPT-4o Grounding → Sourced Citation Stream",
  "Dual Document Ingestion → Semantic Delta Analysis → Materiality Classification → Rules Engine Evaluation → Asynchronous Dispatch",
  "Jira User Story → Architecture Plan → Claude Code Generation → Playwright E2E Testing → GitHub PR Release Candidate",
];

export function SelectedWork() {
  const [activeIdx, setActiveIdx] = useState(0);

  const prevCard = () => setActiveIdx((i) => (i === 0 ? productionWork.length - 1 : i - 1));
  const nextCard = () => setActiveIdx((i) => (i === productionWork.length - 1 ? 0 : i + 1));

  return (
    <section id="work" className="section grid-bg">
      <div className="container">
        
        {/* Section Header */}
        <Reveal>
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              marginBottom: 28,
              flexWrap: "wrap",
              gap: 16,
            }}
          >
            <div style={{ maxWidth: 780 }}>
              <div className="section-eyebrow" style={{ marginBottom: 10 }}>
                01 · Selected Work · Enterprise Gen AI at Scale
              </div>
              <h2
                className="font-display"
                style={{
                  fontSize: "clamp(30px, 3.6vw, 44px)",
                  fontWeight: 700,
                  color: t.ink,
                  margin: "0 0 10px",
                  lineHeight: 1.12,
                  letterSpacing: "-0.03em",
                }}
              >
                Enterprise Gen AI &amp;{" "}
                <span className="font-serif" style={{ color: t.cobalt, fontWeight: 400 }}>
                  hybrid retrieval.
                </span>
              </h2>
              <p style={{ fontSize: 15.5, lineHeight: 1.6, color: t.inkMuted, margin: 0 }}>
                Shipped in production for a major healthcare platform serving CVS Health at Cognizant. Built with Azure AI Search, Azure OpenAI, and .NET Web APIs — designed for sub-second retrieval across 10,00,000+ contracts with verifiable citations.
              </p>
            </div>

            {/* Carousel Navigation Arrows */}
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <button
                onClick={prevCard}
                aria-label="Previous Enterprise System"
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 4,
                  border: "1px solid var(--surface-border-strong)",
                  background: "var(--surface-from)",
                  color: t.ink,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "all 0.15s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "var(--surface-to)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "var(--surface-from)")}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={nextCard}
                aria-label="Next Enterprise System"
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 4,
                  border: "1px solid var(--surface-border-strong)",
                  background: "var(--surface-from)",
                  color: t.ink,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "all 0.15s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "var(--surface-to)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "var(--surface-from)")}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Elastic Expanding Image Cards Carousel (Height Increased to 600px, Zero Internal Scrollbars, Light/Dark Adaptive) */}
        <div
          className="window-mockup"
          style={{
            height: 600,
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            boxShadow: "0 18px 46px -16px rgba(0, 0, 0, 0.14)",
          }}
        >
          
          {/* Mockup Chrome Header */}
          <div
            style={{
              padding: "12px 20px",
              background: "var(--surface-strong-to)",
              borderBottom: "1px solid var(--surface-border-strong)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexShrink: 0,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ display: "flex", gap: 6 }}>
                <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#EF4444", opacity: 0.8 }} />
                <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#F59E0B", opacity: 0.8 }} />
                <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#10B981", opacity: 0.8 }} />
              </div>
              <span className="font-mono" style={{ fontSize: 11, color: t.inkMuted, marginLeft: 12 }}>
                case-study://cognizant/{productionWork[activeIdx].id}
              </span>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: productionWork[activeIdx].status === "Production" ? t.success : t.amber,
                  display: "inline-block",
                }}
              />
              <span className="font-mono" style={{ fontSize: 11, color: t.inkMuted, fontWeight: 500 }}>
                ● {productionWork[activeIdx].status}
              </span>
            </div>
          </div>

          {/* Elastic Card Carousel Track */}
          <div
            style={{
              flex: 1,
              display: "flex",
              overflow: "hidden",
              position: "relative",
              background: "var(--surface-to)",
            }}
          >
            {productionWork.map((project, idx) => {
              const isExpanded = idx === activeIdx;
              const Icon = ICONS[idx] || FileSearch;

              return (
                <div
                  key={project.id}
                  onClick={() => setActiveIdx(idx)}
                  style={{
                    flex: isExpanded ? "6 1 0%" : "0.55 0 72px",
                    display: "flex",
                    flexDirection: "column",
                    borderRight: idx < productionWork.length - 1 ? "1px solid var(--surface-border-strong)" : "none",
                    position: "relative",
                    cursor: isExpanded ? "default" : "pointer",
                    overflow: "hidden",
                    transition: "flex 0.42s cubic-bezier(0.16, 1, 0.3, 1)",
                    background: isExpanded ? "var(--surface-from)" : "var(--surface-to)",
                  }}
                >
                  {/* Collapsed State: Crisp Opaque Architectural Tab (No Leaking Text or Ghost Lines) */}
                  {!isExpanded && (
                    <div
                      style={{
                        position: "relative",
                        zIndex: 2,
                        height: "100%",
                        width: "100%",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "26px 8px",
                        userSelect: "none",
                        background: "var(--surface-to)",
                        overflow: "hidden",
                        transition: "background 0.2s ease",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = "var(--surface-strong-to)")}
                      onMouseLeave={(e) => (e.currentTarget.style.background = "var(--surface-to)")}
                    >
                      <div className="font-mono" style={{ fontSize: 12, fontWeight: 700, color: t.inkDim }}>
                        0{idx + 1}
                      </div>

                      <div
                        style={{
                          width: 38,
                          height: 38,
                          borderRadius: 4,
                          background: "var(--surface-from)",
                          border: "1px solid var(--surface-border-strong)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: t.cobalt,
                        }}
                      >
                        <Icon size={18} />
                      </div>

                      <div
                        className="font-mono"
                        style={{
                          writingMode: "vertical-rl",
                          transform: "rotate(180deg)",
                          fontSize: 11.5,
                          letterSpacing: "0.14em",
                          textTransform: "uppercase",
                          color: t.inkMuted,
                          fontWeight: 700,
                          whiteSpace: "nowrap",
                        }}
                      >
                        {project.title}
                      </div>

                      <span
                        style={{
                          width: 7,
                          height: 7,
                          borderRadius: "50%",
                          background: project.status === "Production" ? t.success : t.amber,
                        }}
                      />
                    </div>
                  )}

                  {/* Expanded State: Clean High-Density Dossier (Zero Scrollbar, Fully Light/Dark Adaptive) */}
                  {isExpanded && (
                    <div
                      style={{
                        position: "relative",
                        zIndex: 2,
                        height: "100%",
                        padding: "30px 42px",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        overflow: "hidden",
                        boxSizing: "border-box",
                        background: "var(--surface-from)",
                      }}
                    >
                      {/* Top Row: Eyebrow, Title & Tagline */}
                      <div>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
                          <div
                            className="font-mono"
                            style={{
                              fontSize: 11,
                              color: t.cobalt,
                              fontWeight: 700,
                              textTransform: "uppercase",
                              letterSpacing: "0.14em",
                            }}
                          >
                            {project.eyebrow}
                          </div>
                          <span className="font-mono" style={{ fontSize: 11.5, color: t.inkDim }}>
                            0{idx + 1} / 0{productionWork.length}
                          </span>
                        </div>

                        <h3 className="font-display" style={{ fontSize: 26, fontWeight: 700, color: t.ink, margin: "0 0 6px" }}>
                          {project.title}
                        </h3>
                        <p style={{ fontSize: 15, color: t.inkMuted, margin: "0 0 22px", lineHeight: 1.5 }}>
                          {project.tagline}
                        </p>

                        {/* 2-Column Split: Problem/Approach vs Verification/Tech */}
                        <div
                          style={{
                            display: "grid",
                            gridTemplateColumns: "1.3fr 0.9fr",
                            gap: 32,
                            alignItems: "start",
                          }}
                          className="proj-grid"
                        >
                          {/* Left Column: Problem & Solution */}
                          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                            <div style={{ borderLeft: `3px solid ${t.coral}`, paddingLeft: 16, background: "var(--surface-to)", padding: "12px 16px", borderRadius: 4 }}>
                              <div className="font-mono" style={{ fontSize: 10.5, color: t.coral, textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700 }}>
                                Problem Statement
                              </div>
                              <div style={{ fontSize: 13.5, lineHeight: 1.55, color: t.inkSoft, marginTop: 4 }}>
                                {project.problem}
                              </div>
                            </div>

                            <div style={{ borderLeft: `3px solid ${t.cobalt}`, paddingLeft: 16, background: "var(--surface-to)", padding: "12px 16px", borderRadius: 4 }}>
                              <div className="font-mono" style={{ fontSize: 10.5, color: t.cobalt, textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700 }}>
                                Architectural Solution
                              </div>
                              <div style={{ fontSize: 13.5, lineHeight: 1.55, color: t.inkSoft, marginTop: 4 }}>
                                {project.approach}
                              </div>
                            </div>
                          </div>

                          {/* Right Column: Verification & Stack */}
                          <div
                            style={{
                              background: "var(--surface-to)",
                              border: "1px solid var(--surface-border)",
                              borderRadius: 4,
                              padding: "18px 20px",
                            }}
                          >
                            <div className="font-mono" style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: t.ink, marginBottom: 12 }}>
                              System Verification
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", gap: 9, marginBottom: 16 }}>
                              <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12.5, color: t.inkSoft }}>
                                <CheckCircle2 size={14} color={t.success} style={{ flexShrink: 0 }} />
                                <span>10L+ Document Embeddings</span>
                              </div>
                              <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12.5, color: t.inkSoft }}>
                                <CheckCircle2 size={14} color={t.success} style={{ flexShrink: 0 }} />
                                <span>Sub-Second Citation Grounding</span>
                              </div>
                              <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12.5, color: t.success }}>
                                <CheckCircle2 size={14} color={t.success} style={{ flexShrink: 0 }} />
                                <span>Zero Production Regressions</span>
                              </div>
                            </div>

                            <div className="font-mono" style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: t.ink, marginBottom: 10 }}>
                              Applied Stack
                            </div>
                            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                              {project.tech.map((tool) => (
                                <span key={tool} className="chip" style={{ fontSize: 11, padding: "3px 9px" }}>
                                  {tool}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Clean Text Workflow Strip (Requested Pipeline) */}
                      <div
                        style={{
                          background: "var(--surface-to)",
                          border: "1px solid var(--surface-border)",
                          borderRadius: 4,
                          padding: "12px 18px",
                          marginTop: 16,
                          marginBottom: 12,
                        }}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                          <span className="font-mono" style={{ fontSize: 10.5, fontWeight: 700, color: t.cobalt, textTransform: "uppercase", letterSpacing: "0.1em" }}>
                            Execution Pipeline:
                          </span>
                          <span className="font-mono" style={{ fontSize: 11.5, color: t.ink, fontWeight: 500 }}>
                            {WORKFLOWS[idx]}
                          </span>
                        </div>
                      </div>

                      {/* Bottom Footer Row */}
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          paddingTop: 12,
                          borderTop: "1px solid var(--line)",
                          fontSize: 12.5,
                          color: t.inkMuted,
                        }}
                      >
                        <div>
                          <strong style={{ color: t.ink }}>Production Impact:</strong> {project.outcome}
                        </div>
                        <span className="font-mono" style={{ fontSize: 11, color: t.cobalt, fontWeight: 600 }}>
                          Cognizant Production Platform
                        </span>
                      </div>

                    </div>
                  )}

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
