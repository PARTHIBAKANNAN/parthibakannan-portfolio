import React from "react";
import { CheckCircle2, Calendar, MapPin, GraduationCap, Briefcase, Award, School } from "lucide-react";
import { t } from "../lib/theme.js";
import { Reveal } from "./Reveal.jsx";
import { aboutSummary, experience } from "../data/content.js";

const PROGRESSION_TIMELINE = [
  {
    period: "Oct 2024 – Present",
    title: "Cognizant Technology Solutions",
    subtitle: "Gen AI Developer · .NET Engineer",
    icon: Briefcase,
    color: t.cobalt,
    active: true,
  },
  {
    period: "Apr 2024 – Oct 2024",
    title: "NEC Corporation India",
    subtitle: "Automation QA → Developer",
    icon: Briefcase,
    color: t.inkMuted,
    active: false,
  },
  {
    period: "2021 – 2025",
    title: "IIT Madras",
    subtitle: "Diploma in Programming",
    icon: GraduationCap,
    color: t.amber,
    active: false,
  },
  {
    period: "2023 – 2024",
    title: "QSpiders",
    subtitle: "Placement Training",
    icon: Award,
    color: t.cobalt,
    active: false,
  },
  {
    period: "2020 – 2024",
    title: "Dr. M.G.R. Educational & Research Institute",
    subtitle: "B.Tech · 90%",
    icon: GraduationCap,
    color: t.aurora,
    active: false,
  },
  {
    period: "2020",
    title: "Lakshmi Matric Hr. Sec. School",
    subtitle: "Class XII · 84%",
    icon: School,
    color: t.coral,
    active: false,
  },
  {
    period: "2018",
    title: "Lakshmi Matric Hr. Sec. School",
    subtitle: "Class X (SSLC) · 94%",
    icon: School,
    color: t.coral,
    active: false,
  },
];

export function Experience() {
  return (
    <section id="experience" className="section grid-bg">
      <div className="container">
        
        {/* Section Header */}
        <Reveal>
          <div style={{ marginBottom: 36, maxWidth: 840 }}>
            <div className="section-eyebrow" style={{ marginBottom: 12 }}>
              04 · Experience &amp; Career Track
            </div>
            <h2
              className="font-display"
              style={{
                fontSize: "clamp(28px, 3.4vw, 42px)",
                fontWeight: 700,
                color: t.ink,
                margin: "0 0 14px",
                lineHeight: 1.15,
                letterSpacing: "-0.03em",
              }}
            >
              Enterprise production{" "}
              <span className="font-serif" style={{ color: t.irisBright, fontWeight: 400 }}>
                track record.
              </span>
            </h2>
            <p style={{ fontSize: 15.5, lineHeight: 1.6, color: t.inkMuted, margin: 0, maxWidth: 680 }}>
              {aboutSummary}
            </p>
          </div>
        </Reveal>

        {/* 2-Column Split: Detailed Production Roles + Chronological Progression Timeline */}
        <div style={{ display: "grid", gridTemplateColumns: "1.25fr 0.9fr", gap: 32, alignItems: "start" }} className="proj-grid">
          
          {/* Left Column: Detailed Production Roles */}
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {experience.map((e, idx) => {
              const Icon = e.icon;
              return (
                <Reveal key={e.company} delay={idx * 60}>
                  <div
                    className="editorial-card"
                    style={{
                      padding: "26px 26px",
                      borderLeft: e.current ? `3px solid ${t.cobalt}` : "1px solid var(--surface-border)",
                    }}
                  >
                    {/* Top Row: Company, Role & Timeframe */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        justifyContent: "space-between",
                        gap: 16,
                        marginBottom: 16,
                        flexWrap: "wrap",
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
                          }}
                        >
                          <Icon size={19} color={e.current ? t.cobalt : t.inkMuted} />
                        </div>
                        <div>
                          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                            <h3 className="font-display" style={{ fontSize: 18, fontWeight: 700, color: t.ink, margin: 0 }}>
                              {e.company}
                            </h3>
                          </div>
                          <div className="font-mono" style={{ fontSize: 12.5, color: t.cobalt, fontWeight: 600, marginTop: 3 }}>
                            {e.role}
                          </div>
                        </div>
                      </div>

                      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 3 }}>
                        <div className="font-mono" style={{ fontSize: 11.5, color: t.ink, fontWeight: 600, display: "flex", alignItems: "center", gap: 5 }}>
                          <Calendar size={12} color={t.inkMuted} /> {e.period}
                        </div>
                        <div className="font-mono" style={{ fontSize: 10.5, color: t.inkMuted, display: "flex", alignItems: "center", gap: 3 }}>
                          <MapPin size={10} /> {e.location}
                        </div>
                      </div>
                    </div>

                    {/* Bullet Points */}
                    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                      {e.points.map((pt, pIdx) => (
                        <div key={pIdx} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                          <CheckCircle2 size={15} color={t.cobalt} style={{ flexShrink: 0, marginTop: 3 }} />
                          <span style={{ fontSize: 13.5, color: t.inkSoft, lineHeight: 1.5 }}>
                            {pt}
                          </span>
                        </div>
                      ))}
                    </div>

                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Right Column: Career & Foundations Progression Timeline (Fills Empty Space Elegantly) */}
          <div
            className="editorial-card"
            style={{
              padding: "26px 26px",
              background: "var(--surface-from)",
            }}
          >
            <div className="font-mono" style={{ fontSize: 10.5, fontWeight: 700, color: t.cobalt, textTransform: "uppercase", letterSpacing: "0.14em", marginBottom: 6 }}>
              Progression Track
            </div>
            <h3 className="font-display" style={{ fontSize: 18, fontWeight: 700, color: t.ink, margin: "0 0 20px" }}>
              Education to Enterprise AI
            </h3>

            {/* Connected Vertical Timeline */}
            <div style={{ display: "flex", flexDirection: "column", position: "relative" }}>
              <div
                style={{
                  position: "absolute",
                  left: 15,
                  top: 12,
                  bottom: 30,
                  width: 2,
                  background: "var(--line)",
                }}
              />

              {PROGRESSION_TIMELINE.map((item, idx) => {
                const ItemIcon = item.icon;
                return (
                  <div
                    key={item.title}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 16,
                      position: "relative",
                      paddingBottom: idx < PROGRESSION_TIMELINE.length - 1 ? 22 : 0,
                    }}
                  >
                    {/* Node Dot */}
                    <div
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: "50%",
                        background: item.active ? "var(--btn-primary-bg)" : "var(--surface-to)",
                        border: item.active ? `2px solid ${item.color}` : "1px solid var(--surface-border-strong)",
                        color: item.active ? "#FFFFFF" : item.color,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        zIndex: 2,
                        boxShadow: item.active ? "0 0 12px rgba(59, 130, 246, 0.35)" : "none",
                      }}
                    >
                      <ItemIcon size={14} />
                    </div>

                    {/* Timeline Text Block */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div className="font-mono" style={{ fontSize: 10, color: item.active ? t.cobalt : t.inkDim, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 700 }}>
                        {item.period}
                      </div>
                      <div className="font-display" style={{ fontSize: 14.5, fontWeight: 700, color: t.ink, marginTop: 2 }}>
                        {item.title}
                      </div>
                      <div className="font-mono" style={{ fontSize: 11.5, color: t.inkMuted, marginTop: 2, fontWeight: 500 }}>
                        {item.subtitle}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
