import React from "react";
import { t, cssThemeBlock } from "./lib/theme.js";
import { Nav } from "./components/Nav.jsx";
import { Hero } from "./components/Hero.jsx";
import { FlagshipShowcase } from "./components/FlagshipShowcase.jsx";
import { SelectedWork } from "./components/SelectedWork.jsx";
import { Builds } from "./components/Builds.jsx";
import { Experience } from "./components/Experience.jsx";
import { Credentials } from "./components/Credentials.jsx";
import { Achievements } from "./components/Achievements.jsx";
import { Leadership } from "./components/Leadership.jsx";
import { Stack } from "./components/Stack.jsx";
import { AIChatbot } from "./components/AIChatbot.jsx";
import { Contact } from "./components/Contact.jsx";
import { Footer } from "./components/Footer.jsx";

const globalStyles = `
${cssThemeBlock}

* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
  margin: 0;
  background: ${t.bg};
  color: ${t.ink};
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  overflow-x: hidden;
  transition: background 0.25s ease, color 0.25s ease;
}

.font-display { font-family: 'Plus Jakarta Sans', sans-serif; letter-spacing: -0.03em; }
.font-body { font-family: 'Inter', sans-serif; }
.font-mono { font-family: 'JetBrains Mono', monospace; }
.font-serif { font-family: 'Instrument Serif', Georgia, serif; font-style: italic; font-weight: 400; }

/* Architectural Drafting Grid Background */
.grid-bg {
  position: relative;
  background-size: 48px 48px;
  background-image: 
    linear-gradient(to right, var(--grid-line) 1px, transparent 1px),
    linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px);
}

.editorial-card {
  background: var(--surface-from);
  border: 1px solid var(--surface-border);
  border-radius: 4px;
  position: relative;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}
.editorial-card:hover {
  border-color: var(--surface-border-strong);
  box-shadow: 0 16px 40px -12px rgba(0, 0, 0, 0.08);
}

.window-mockup {
  border: 1px solid var(--surface-border-strong);
  border-radius: 6px;
  background: var(--surface-from);
  overflow: hidden;
  box-shadow: 0 14px 44px -14px rgba(0, 0, 0, 0.1);
}

.chip {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 4px 10px; border-radius: 4px;
  background: var(--chip-bg);
  border: 1px solid var(--chip-border);
  font-size: 11px; color: var(--chip-text);
  font-family: 'JetBrains Mono', monospace; font-weight: 500;
  letter-spacing: -0.01em; white-space: nowrap; line-height: 1.4;
}

.btn-primary {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 12px 24px; border-radius: 4px;
  background: var(--btn-primary-bg);
  color: var(--btn-primary-text);
  font-weight: 600; font-size: 13.5px; border: 1px solid transparent; cursor: pointer;
  font-family: 'Inter', sans-serif;
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  text-decoration: none;
}
.btn-primary:hover {
  background: var(--btn-primary-hover);
  transform: translateY(-1px);
  box-shadow: 0 8px 24px -6px rgba(0, 0, 0, 0.2);
}

.btn-ghost {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 12px 24px; border-radius: 4px;
  background: var(--ghost-bg); color: ${t.ink}; font-weight: 500; font-size: 13.5px;
  border: 1px solid var(--ghost-border); cursor: pointer;
  font-family: 'Inter', sans-serif; text-decoration: none;
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}
.btn-ghost:hover {
  background: var(--ghost-hover-bg);
  border-color: var(--ink-muted);
  transform: translateY(-1px);
}

.section-eyebrow {
  font-family: 'JetBrains Mono', monospace; font-size: 11px;
  letter-spacing: 0.15em; text-transform: uppercase; color: var(--ink-muted); font-weight: 600;
}

.section { padding: 80px 0; position: relative; border-bottom: 1px solid var(--line); }
.section-tight { padding: 56px 0; position: relative; border-bottom: 1px solid var(--line); }
.container { max-width: 1240px; margin: 0 auto; padding: 0 32px; }

a { color: inherit; text-decoration: none; }

.skip-link {
  position: absolute; left: 12px; top: -60px; z-index: 1000;
  background: ${t.ink}; color: ${t.bg}; padding: 10px 16px; border-radius: 4px;
  font-family: 'Inter', sans-serif; font-size: 13px; font-weight: 600;
  transition: top 0.2s ease;
}
.skip-link:focus { top: 12px; }

:focus-visible {
  outline: 2px solid ${t.cobalt};
  outline-offset: 2px;
}

.show-mobile { display: none; }

/* Interactive Hover Color-Grade Frame */
.portrait-frame {
  position: relative;
  border-radius: 2px;
  overflow: hidden;
  background: #000000;
  border: 1px solid var(--surface-border-strong);
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s ease;
}
.portrait-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(100%) contrast(1.15) brightness(0.95);
  transition: filter 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}
.portrait-frame:hover .portrait-img {
  filter: grayscale(0%) contrast(1.05) saturate(1.15);
  transform: scale(1.025);
}

/* Smooth Infinite Marquee Animation */
@keyframes marqueeScroll {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

.animate-marquee {
  display: flex;
  width: max-content;
  animation: marqueeScroll 28s linear infinite;
}
.animate-marquee:hover {
  animation-play-state: paused;
}

/* Ambient Floating Accents */
@keyframes floatDot {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-7px) rotate(5deg); }
}

@keyframes pulseGlow {
  0%, 100% { transform: scale(1); opacity: 0.9; }
  50% { transform: scale(1.25); opacity: 0.4; }
}

.ambient-float {
  animation: floatDot 5s ease-in-out infinite;
}
.ambient-pulse {
  animation: pulseGlow 2.5s ease-in-out infinite;
}

/* Minimalist Architectural Scrollbar */
::-webkit-scrollbar {
  width: 5px;
  height: 5px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background: var(--surface-border-strong);
  border-radius: 999px;
}
::-webkit-scrollbar-thumb:hover {
  background: var(--ink-muted);
}

@media (max-width: 980px) { .proj-grid { grid-template-columns: 1fr !important; gap: 32px !important; } }
@media (max-width: 880px) {
  .section { padding: 60px 0; }
  .section-tight { padding: 44px 0; }
  .container { padding: 0 20px; }
  .hide-mobile { display: none !important; }
  .show-mobile { display: flex; }
  .hero-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
}
`;

export default function Portfolio() {
  return (
    <div className="font-body" style={{ background: t.bg, color: t.ink, minHeight: "100vh" }}>
      <style>{globalStyles}</style>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Nav />
      <main id="main-content">
        <Hero />
        <SelectedWork />
        <FlagshipShowcase />
        <Builds />
        <Experience />
        <Credentials />
        <Achievements />
        <Leadership />
        <Stack />
        <Contact />
      </main>
      <AIChatbot />
      <Footer />
    </div>
  );
}
