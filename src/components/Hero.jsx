import React from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { t } from "../lib/theme.js";

const PORTRAIT = "/portrait.jpg";
const RESUME_PDF = "/resume.pdf";

export function Hero() {
  return (
    <section
      id="top"
      className="grid-bg"
      style={{
        minHeight: "100vh",
        boxSizing: "border-box",
        paddingTop: 92,
        paddingBottom: 48,
        position: "relative",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      
      {/* Ambient Drifting Background Accents (Subtle and Kept Strictly In-Bounds) */}
      <div
        className="ambient-float"
        style={{
          position: "absolute",
          top: "14%",
          left: "5%",
          width: 8,
          height: 8,
          borderRadius: "50%",
          background: t.cobalt,
          opacity: 0.45,
          pointerEvents: "none",
        }}
      />
      <div
        className="ambient-float"
        style={{
          position: "absolute",
          top: "68%",
          left: "8%",
          width: 6,
          height: 6,
          borderRadius: "50%",
          background: t.amber,
          opacity: 0.4,
          animationDelay: "1.5s",
          pointerEvents: "none",
        }}
      />
      <div
        className="ambient-pulse"
        style={{
          position: "absolute",
          bottom: "14%",
          left: "48%",
          width: 5,
          height: 5,
          borderRadius: "50%",
          background: t.success,
          opacity: 0.35,
          pointerEvents: "none",
        }}
      />

      <div className="container" style={{ width: "100%", margin: "0 auto" }}>
        
        {/* Main Hero Split Grid (Balanced 1.2fr / 0.8fr) */}
        <div className="hero-grid" style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: 54, alignItems: "center" }}>
          
          {/* Left Column: Editorial Headline & Punchline */}
          <div>
            {/* Eyebrow Classification */}
            <div
              className="font-mono"
              style={{
                fontSize: 11.5,
                fontWeight: 600,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: t.inkMuted,
                marginBottom: 16,
              }}
            >
              Gen AI Developer · Enterprise &amp; Quant Systems
            </div>

            {/* Editorial Headline - Three Balanced Lines */}
            <h1
              className="font-display"
              style={{
                fontSize: "clamp(42px, 5vw, 66px)",
                fontWeight: 800,
                lineHeight: 1.07,
                margin: "0 0 22px",
                color: t.ink,
                letterSpacing: "-0.035em",
              }}
            >
              I architect autonomous<br />
              AI systems that feel<br />
              <span className="font-serif" style={{ color: t.irisBright, fontWeight: 400 }}>
                precise.
              </span>
            </h1>

            {/* Subtitle Filling Viewport Space Generously */}
            <p
              style={{
                fontSize: "clamp(16px, 1.22vw, 17.5px)",
                lineHeight: 1.68,
                color: t.inkMuted,
                maxWidth: 650,
                margin: "0 0 28px",
                fontWeight: 400,
              }}
            >
              Gen AI Developer at <strong>Cognizant</strong>, engineering production hybrid RAG search across <strong>10,00,000+ enterprise contracts</strong> on Azure. Creator of independent low-latency financial systems and autonomous desktop companion tools. Grounded in deterministic code, verified benchmarks, and sub-second execution.
            </p>

            {/* High-Contrast Action CTAs */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 14, alignItems: "center", marginBottom: 32 }}>
              <a href="#work" className="btn-primary" style={{ padding: "13px 26px", fontSize: 14 }}>
                View selected work <ArrowDown size={14} />
              </a>
              <a
                href={RESUME_PDF}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
                style={{ padding: "13px 26px", fontSize: 14 }}
              >
                Résumé <ArrowUpRight size={14} />
              </a>
            </div>

            {/* Editorial Micro-Metrics Ribbon */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                gap: 24,
                paddingTop: 24,
                borderTop: "1px solid var(--line)",
              }}
            >
              <div>
                <div className="font-mono" style={{ fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: t.inkDim }}>
                  Azure AI Search
                </div>
                <div className="font-display" style={{ fontSize: 20.5, fontWeight: 700, color: t.ink, marginTop: 4 }}>
                  10L+ Contracts
                </div>
              </div>

              <div>
                <div className="font-mono" style={{ fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: t.inkDim }}>
                  Certified Architect
                </div>
                <div className="font-display" style={{ fontSize: 20.5, fontWeight: 700, color: t.ink, marginTop: 4 }}>
                  Claude &amp; Azure
                </div>
              </div>

              <div>
                <div className="font-mono" style={{ fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: t.inkDim }}>
                  Cognizant Honor
                </div>
                <div className="font-display" style={{ fontSize: 20.5, fontWeight: 700, color: t.ink, marginTop: 4 }}>
                  ADM Star 2025
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Architectural Framed Portrait */}
          <div style={{ position: "relative", display: "flex", justifyContent: "center" }}>
            <div style={{ position: "relative", width: "100%", maxWidth: 325 }}>
              
              {/* Playful Floating Accent Geometry (Contained Neatly) */}
              <div
                className="ambient-float"
                style={{
                  position: "absolute",
                  top: -12,
                  right: -8,
                  width: 36,
                  height: 36,
                  background: "#D9F99D",
                  borderRadius: 6,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 15,
                  color: "#1E293B",
                  fontWeight: 900,
                  boxShadow: "0 8px 20px rgba(217, 249, 157, 0.4)",
                  zIndex: 2,
                }}
              >
                ✦
              </div>

              <div
                className="ambient-pulse"
                style={{
                  position: "absolute",
                  bottom: 24,
                  left: -12,
                  width: 22,
                  height: 22,
                  background: "#F87171",
                  borderRadius: "50%",
                  opacity: 0.85,
                  zIndex: 2,
                }}
              />

              {/* Framed Card */}
              <div className="portrait-frame" style={{ aspectRatio: "4 / 5", width: "100%", boxShadow: "0 22px 52px -16px rgba(0,0,0,0.22)" }}>
                <img
                  src={PORTRAIT}
                  alt="Parthibakannan S"
                  className="portrait-img"
                />
              </div>

              {/* Index & Discipline Underline Label */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginTop: 12,
                  padding: "0 4px",
                }}
              >
                <span className="font-mono" style={{ fontSize: 11, fontWeight: 700, color: t.ink }}>
                  01
                </span>
                <span
                  className="font-mono"
                  style={{
                    fontSize: 10.5,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: t.inkMuted,
                    fontWeight: 600,
                  }}
                >
                  Chennai · India
                </span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
