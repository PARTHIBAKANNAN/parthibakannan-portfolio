import React from "react";
import { ArrowUpRight, ShieldCheck, Sparkles, Award, GraduationCap } from "lucide-react";
import { t } from "../lib/theme.js";
import { Reveal } from "./Reveal.jsx";
import { certifications, education } from "../data/content.js";

export function Credentials() {
  return (
    <section id="credentials" className="section grid-bg">
      <div className="container">
        
        {/* Section Header */}
        <Reveal>
          <div style={{ marginBottom: 40, maxWidth: 840 }}>
            <div className="section-eyebrow" style={{ marginBottom: 14 }}>
              05 · Credentials &amp; Verified Foundations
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
              Certified expertise &amp;{" "}
              <span className="font-serif" style={{ color: t.cobalt, fontWeight: 400 }}>
                academic discipline.
              </span>
            </h2>
            <p style={{ fontSize: 16, lineHeight: 1.6, color: t.inkMuted, margin: 0, maxWidth: 680 }}>
              Official certifications across Anthropic, Microsoft Azure AI, HackerRank Gold SQL, and foundational coursework from IIT Madras.
            </p>
          </div>
        </Reveal>

        {/* Credentials Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 18 }}>
          
          {/* Certifications */}
          {certifications.map((cert, idx) => {
            const isClaude = cert.issuer === "Anthropic";
            return (
              <Reveal key={cert.code} delay={idx * 50}>
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-card"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "22px 24px",
                    textDecoration: "none",
                    height: "100%",
                    position: "relative",
                    border: isClaude ? `1.5px solid ${t.cobalt}` : "1px solid var(--surface-border)",
                    boxShadow: isClaude ? "0 8px 24px -10px rgba(59, 130, 246, 0.3)" : undefined,
                    background: isClaude ? "var(--surface-strong-from)" : "var(--surface-from)",
                  }}
                >
                  {isClaude && (
                    <div
                      style={{
                        position: "absolute",
                        top: 0,
                        right: 20,
                        transform: "translateY(-50%)",
                        background: t.cobalt,
                        color: "#FFFFFF",
                        fontSize: 9.5,
                        fontFamily: "'JetBrains Mono', monospace",
                        fontWeight: 700,
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        padding: "2px 8px",
                        borderRadius: 2,
                      }}
                    >
                      Featured Architect
                    </div>
                  )}

                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <div
                      style={{
                        width: 42,
                        height: 42,
                        borderRadius: 4,
                        background: isClaude ? "rgba(59, 130, 246, 0.12)" : "var(--surface-to)",
                        border: isClaude ? "1px solid rgba(59, 130, 246, 0.3)" : "1px solid var(--surface-border)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      {isClaude ? <Sparkles size={19} color={t.cobalt} /> : <ShieldCheck size={18} color={t.aurora} />}
                    </div>
                    <div>
                      <div className="font-display" style={{ fontSize: 14.5, fontWeight: 700, color: t.ink, lineHeight: 1.3 }}>
                        {cert.label}
                      </div>
                      <div className="font-mono" style={{ fontSize: 11, color: isClaude ? t.cobalt : t.inkMuted, marginTop: 4, letterSpacing: "0.05em", fontWeight: isClaude ? 600 : 400 }}>
                        {cert.issuer.toUpperCase()} · {cert.code}
                      </div>
                    </div>
                  </div>

                  <ArrowUpRight size={15} color={isClaude ? t.cobalt : t.inkDim} style={{ flexShrink: 0, marginLeft: 10 }} />
                </a>
              </Reveal>
            );
          })}

          {/* Education */}
          {education.map((edu, idx) => (
            <Reveal key={edu.title} delay={(certifications.length + idx) * 50}>
              <div
                className="editorial-card"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "22px 24px",
                  height: "100%",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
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
                      flexShrink: 0,
                    }}
                  >
                    <GraduationCap size={18} color={t.amber} />
                  </div>
                  <div>
                    <div className="font-display" style={{ fontSize: 14.5, fontWeight: 700, color: t.ink, lineHeight: 1.3 }}>
                      {edu.title}
                    </div>
                    <div className="font-mono" style={{ fontSize: 11, color: t.inkMuted, marginTop: 4, letterSpacing: "0.05em" }}>
                      {edu.org}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}

        </div>

      </div>
    </section>
  );
}
