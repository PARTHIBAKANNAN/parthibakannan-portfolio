import React, { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { t } from "../lib/theme.js";
import { ThemeToggle } from "./ThemeToggle.jsx";

const RESUME_PDF = "/resume.pdf";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openChat = () => {
    window.dispatchEvent(new CustomEvent("portfolio:open-chat"));
    setMenuOpen(false);
  };

  const navLinks = [
    { href: "#work", label: "Enterprise AI" },
    { href: "#systems", label: "Quant Labs" },
    { href: "#builds", label: "AI Products" },
    { href: "#experience", label: "Experience" },
    { href: "#credentials", label: "Credentials" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: scrolled ? "var(--nav-bg-scrolled)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid var(--line)" : "1px solid transparent",
        transition: "all 0.25s ease",
      }}
    >
      <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 56 }}>
        
        {/* Brand Lockup */}
        <a href="#top" style={{ display: "flex", alignItems: "baseline", gap: 10, textDecoration: "none" }}>
          <span className="font-display" style={{ fontSize: 15, fontWeight: 700, color: t.ink, letterSpacing: "-0.02em" }}>
            Parthibakannan S
          </span>
          <span className="font-mono hide-mobile" style={{ fontSize: 11, color: t.inkMuted, fontWeight: 500 }}>
            · Gen AI Engineer
          </span>
        </a>

        {/* Desktop Links */}
        <nav className="hide-mobile" style={{ display: "flex", alignItems: "center", gap: 24 }}>
          {navLinks.map((link) => {
            const linkStyle = {
              fontSize: 13.5,
              fontWeight: 500,
              color: t.inkMuted,
              transition: "color 0.15s ease",
              cursor: "pointer",
              background: "transparent",
              border: "none",
              padding: 0,
              fontFamily: "inherit",
            };
            return link.onClick ? (
              <button
                key={link.label}
                type="button"
                onClick={link.onClick}
                style={linkStyle}
                onMouseEnter={(e) => (e.currentTarget.style.color = t.ink)}
                onMouseLeave={(e) => (e.currentTarget.style.color = t.inkMuted)}
              >
                {link.label}
              </button>
            ) : (
              <a
                key={link.href}
                href={link.href}
                style={linkStyle}
                onMouseEnter={(e) => (e.currentTarget.style.color = t.ink)}
                onMouseLeave={(e) => (e.currentTarget.style.color = t.inkMuted)}
              >
                {link.label}
              </a>
            );
          })}

          <ThemeToggle />
        </nav>

        {/* Mobile Menu Button */}
        <div className="show-mobile" style={{ alignItems: "center", gap: 12 }}>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle Navigation Menu"
            style={{
              background: "transparent",
              border: "1px solid var(--line)",
              borderRadius: 4,
              padding: 7,
              color: t.ink,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          className="show-mobile"
          style={{
            position: "absolute",
            top: 68,
            left: 0,
            right: 0,
            background: "var(--bg)",
            borderBottom: "1px solid var(--line)",
            flexDirection: "column",
            padding: "20px 24px",
            gap: 16,
            boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
          }}
        >
          {navLinks.map((link) => (
            link.onClick ? (
              <button
                key={link.label}
                type="button"
                onClick={link.onClick}
                style={{
                  background: "transparent",
                  border: "none",
                  textAlign: "left",
                  fontSize: 15,
                  fontWeight: 600,
                  color: t.ink,
                  padding: "8px 0",
                  cursor: "pointer",
                }}
              >
                {link.label}
              </button>
            ) : (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                style={{
                  fontSize: 15,
                  fontWeight: 600,
                  color: t.ink,
                  padding: "8px 0",
                  borderBottom: "1px solid var(--line)",
                }}
              >
                {link.label}
              </a>
            )
          ))}
        </div>
      )}
    </header>
  );
}
