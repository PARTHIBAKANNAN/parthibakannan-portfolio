import React from "react";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal.jsx";

const RESUME_PDF = "/resume.pdf";

export function Contact() {
  return (
    <section
      id="contact"
      style={{
        background: "#4353FF",
        color: "#FFFFFF",
        padding: "100px 0 110px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative Architectural Concentric Lime Rings Graphic (Supertibs Signature Accent) */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          right: -80,
          bottom: -140,
          width: 440,
          height: 440,
          borderRadius: "50%",
          border: "48px solid #D9F99D",
          opacity: 0.9,
          pointerEvents: "none",
          zIndex: 1,
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          right: 40,
          bottom: -20,
          width: 200,
          height: 200,
          borderRadius: "50%",
          background: "#D9F99D",
          opacity: 0.25,
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        <Reveal>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1.3fr 0.7fr",
              gap: 60,
              alignItems: "center",
            }}
            className="proj-grid"
          >
            {/* Left Column: Massive Editorial Statement */}
            <div>
              <div
                className="font-mono"
                style={{
                  fontSize: 11.5,
                  fontWeight: 700,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "#D9F99D",
                  marginBottom: 12,
                }}
              >
                09 · DIRECT COMMUNICATION · AVAILABLE FOR ROLES
              </div>
              <div
                className="font-mono"
                style={{
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "rgba(255, 255, 255, 0.75)",
                  marginBottom: 20,
                }}
              >
                HAVE AN AMBITIOUS SYSTEM TO BUILD?
              </div>

              <h2
                className="font-display"
                style={{
                  fontSize: "clamp(44px, 5.8vw, 82px)",
                  fontWeight: 800,
                  lineHeight: 1.02,
                  color: "#FFFFFF",
                  margin: "0 0 28px",
                  letterSpacing: "-0.04em",
                }}
              >
                Let's make it feel{" "}
                <span
                  style={{
                    color: "#D9F99D",
                    fontFamily: "'Instrument Serif', Georgia, serif",
                    fontStyle: "italic",
                    fontWeight: 400,
                  }}
                >
                  simple.
                </span>
              </h2>

              <p
                style={{
                  fontSize: "clamp(16px, 1.3vw, 19px)",
                  lineHeight: 1.6,
                  color: "rgba(255, 255, 255, 0.85)",
                  maxWidth: 580,
                  margin: 0,
                  fontWeight: 400,
                }}
              >
                I'm open to senior engineering roles and select collaborations across Generative AI products, hybrid RAG retrieval, low-latency market sockets, and distributed .NET architectures.
              </p>
            </div>

            {/* Right Column: Architectural Communication Links (Supertibs Editorial Style) */}
            <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
              {[
                {
                  label: "Direct Email",
                  val: "parthisivaram45@gmail.com",
                  href: "mailto:parthisivaram45@gmail.com",
                },
                {
                  label: "Direct WhatsApp",
                  val: "+91 91235 91335",
                  href: "https://wa.me/919123591335?text=Hi%20Parthibakannan,%20reaching%20out%20from%20your%20portfolio",
                },
                {
                  label: "LinkedIn",
                  val: "linkedin.com/in/parthibakannan-s",
                  href: "https://www.linkedin.com/in/parthibakannan-s",
                },
                {
                  label: "GitHub",
                  val: "github.com/PARTHIBAKANNAN",
                  href: "https://github.com/PARTHIBAKANNAN",
                },
                {
                  label: "Curated Résumé",
                  val: "Official Résumé (PDF)",
                  href: RESUME_PDF,
                },
              ].map((item, idx) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("mailto") ? "_self" : "_blank"}
                  rel="noopener noreferrer"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "20px 0",
                    borderBottom: "1px solid rgba(255, 255, 255, 0.2)",
                    borderTop: idx === 0 ? "1px solid rgba(255, 255, 255, 0.2)" : "none",
                    textDecoration: "none",
                    color: "#FFFFFF",
                    transition: "all 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.paddingLeft = "8px";
                    e.currentTarget.style.color = "#D9F99D";
                    e.currentTarget.style.borderBottomColor = "#D9F99D";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.paddingLeft = "0px";
                    e.currentTarget.style.color = "#FFFFFF";
                    e.currentTarget.style.borderBottomColor = "rgba(255, 255, 255, 0.2)";
                  }}
                >
                  <div>
                    <div className="font-mono" style={{ fontSize: 10, color: "#D9F99D", textTransform: "uppercase", letterSpacing: "0.14em", fontWeight: 700, marginBottom: 3 }}>
                      {item.label}
                    </div>
                    <div className="font-display" style={{ fontSize: "clamp(16px, 1.3vw, 20px)", fontWeight: 600 }}>
                      {item.val}
                    </div>
                  </div>

                  <ArrowUpRight size={20} color="#D9F99D" style={{ flexShrink: 0, marginLeft: 16 }} />
                </a>
              ))}
            </div>

          </div>
        </Reveal>
      </div>
    </section>
  );
}
