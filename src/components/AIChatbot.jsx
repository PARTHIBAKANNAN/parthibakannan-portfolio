import React, { useState, useEffect, useRef } from "react";
import { Send, Bot, X, Loader2 } from "lucide-react";
import { t } from "../lib/theme.js";
import { REDUCE } from "../lib/motion.js";

const PORTRAIT = "/portrait.jpg";

export function AIChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([{
    role: "assistant",
    content: "Hi — I'm an AI assistant trained on Parthi's engineering work. Ask me about his enterprise RAG systems at Cognizant (10L+ contracts for CVS Health), high-speed quant platforms (PulseHunter screener & NUKEBOX options lab), autonomous agents (J.A.R.V.I.S. & TheraBot), or verified credentials."
  }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);
  const inputRef = useRef(null);
  const openerRef = useRef(null);

  useEffect(() => { if (open && endRef.current) endRef.current.scrollIntoView({ behavior: "smooth" }); }, [messages, loading, open]);

  useEffect(() => {
    const onOpen = () => { openerRef.current = document.activeElement; setOpen(true); };
    window.addEventListener("portfolio:open-chat", onOpen);
    return () => window.removeEventListener("portfolio:open-chat", onOpen);
  }, []);

  useEffect(() => {
    if (open) inputRef.current?.focus();
    else openerRef.current?.focus?.();
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const suggestions = [
    "Tell me about the 10L+ contracts RAG pipeline at Cognizant.",
    "How does the PulseHunter screener track 210 equities?",
    "What are his verified certifications & awards?",
  ];

  async function send(text) {
    const userMsg = (text ?? input).trim();
    if (!userMsg || loading) return;
    const next = [...messages, { role: "user", content: userMsg }];
    setMessages(next); setInput(""); setLoading(true);
    try {
      const apiMessages = next.map(m => ({ role: m.role, content: m.content }));
      const res = await fetch("/api/chat", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: apiMessages }),
      });
      const data = await res.json();
      const reply = (data.reply || data.response || "").trim()
        || "Sorry — I couldn't reach the model just now. Try again, or email parthisivaram45@gmail.com.";
      setMessages(prev => [...prev, { role: "assistant", content: reply }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: "assistant", content: "Network hiccup — I couldn't reach the model. You can email Parthi at parthisivaram45@gmail.com." }]);
    } finally { setLoading(false); }
  }

  return (
    <>
      {/* Sleek Minimalist Robot Icon Launcher Button */}
      <button
        onClick={() => { openerRef.current = document.activeElement; setOpen(o => !o); }}
        aria-label={open ? "Close assistant" : "Open assistant"}
        style={{
          position: "fixed", right: 24, bottom: 24, zIndex: 200,
          width: 52, height: 52, borderRadius: "50%", cursor: "pointer",
          background: "var(--btn-primary-bg)",
          color: "var(--btn-primary-text)",
          border: "1px solid var(--surface-border-strong)",
          boxShadow: "0 10px 30px -6px rgba(0, 0, 0, 0.25)",
          display: "flex", alignItems: "center", justifyContent: "center",
          transition: "all 0.22s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
        onMouseEnter={e => {
          e.currentTarget.style.transform = "scale(1.08) translateY(-2px)";
          e.currentTarget.style.boxShadow = "0 14px 36px -6px rgba(0, 0, 0, 0.35)";
        }}
        onMouseLeave={e => {
          e.currentTarget.style.transform = "scale(1) translateY(0)";
          e.currentTarget.style.boxShadow = "0 10px 30px -6px rgba(0, 0, 0, 0.25)";
        }}
      >
        {open ? <X size={20} /> : <Bot size={22} />}
      </button>

      {open && (
        <div
          id="ask"
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio assistant"
          className="window-mockup"
          style={{
            position: "fixed", right: 24, bottom: 88, zIndex: 199,
            width: "min(400px, calc(100vw - 32px))",
            height: "min(530px, calc(100vh - 110px))",
            background: "var(--surface-from)",
            border: "1px solid var(--surface-border-strong)",
            boxShadow: "0 24px 60px -16px rgba(0, 0, 0, 0.22)",
            display: "flex", flexDirection: "column",
            borderRadius: 6,
            animation: REDUCE ? "none" : "popIn 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          {/* Header Bar Matching Application Window Styling */}
          <div
            style={{
              padding: "12px 18px",
              background: "var(--surface-strong-to)",
              borderBottom: "1px solid var(--surface-border-strong)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 30, height: 30, borderRadius: 4, overflow: "hidden", border: "1px solid var(--surface-border-strong)", flexShrink: 0 }}>
                <img src={PORTRAIT} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }} />
              </div>
              <div>
                <div className="font-display" style={{ fontSize: 13.5, fontWeight: 700, color: t.ink, lineHeight: 1.2 }}>
                  Parthi AI Assistant
                </div>
                <div className="font-mono" style={{ fontSize: 10, color: t.success, marginTop: 2, display: "flex", alignItems: "center", gap: 4 }}>
                  <span style={{ width: 5, height: 5, borderRadius: "50%", background: t.success, display: "inline-block" }} />
                  Powered by Cloudflare AI
                </div>
              </div>
            </div>

            <button
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
              style={{
                background: "transparent",
                border: "none",
                color: t.inkMuted,
                cursor: "pointer",
                padding: 6,
                borderRadius: 4,
                display: "flex",
                alignItems: "center",
                transition: "all 0.15s",
              }}
              onMouseEnter={e => { e.currentTarget.style.color = t.ink; }}
              onMouseLeave={e => { e.currentTarget.style.color = t.inkMuted; }}
            >
              <X size={16} />
            </button>
          </div>

          {/* Messages Stream */}
          <div style={{ flex: 1, padding: 16, overflowY: "auto", display: "flex", flexDirection: "column", gap: 12 }}>
            {messages.map((m, i) => (
              <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
                <div
                  style={{
                    maxWidth: "88%",
                    padding: "10px 14px",
                    borderRadius: 4,
                    fontSize: 13,
                    lineHeight: 1.55,
                    whiteSpace: "pre-wrap",
                    background: m.role === "user" ? "var(--btn-primary-bg)" : "var(--surface-to)",
                    color: m.role === "user" ? "var(--btn-primary-text)" : t.ink,
                    border: m.role === "user" ? "1px solid transparent" : "1px solid var(--surface-border)",
                  }}
                >
                  {m.role === "assistant" && (
                    <div className="font-mono" style={{ fontSize: 9.5, color: t.cobalt, marginBottom: 4, letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 700 }}>
                      Cloudflare AI
                    </div>
                  )}
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div style={{ display: "flex", justifyContent: "flex-start" }}>
                <div style={{ padding: "8px 12px", borderRadius: 4, background: "var(--surface-to)", border: "1px solid var(--surface-border)", display: "flex", gap: 6, alignItems: "center" }}>
                  <span className="font-mono" style={{ fontSize: 10, color: t.cobalt }}>Thinking</span>
                  {[0, 1, 2].map(i => <span key={i} style={{ width: 4, height: 4, borderRadius: "50%", background: t.cobalt, animation: "pulseSoft 1.4s infinite", animationDelay: `${i * 0.2}s` }} />)}
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Quick Prompt Chips */}
          {messages.length <= 1 && (
            <div style={{ padding: "0 14px 12px", display: "flex", flexWrap: "wrap", gap: 6 }}>
              {suggestions.map(s => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="chip"
                  style={{
                    fontSize: 11,
                    cursor: "pointer",
                    textAlign: "left",
                    transition: "all 0.15s",
                    fontFamily: "inherit",
                    whiteSpace: "normal",
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = t.ink; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--chip-border)"; }}
                >
                  ✦ {s}
                </button>
              ))}
            </div>
          )}

          {/* Input Terminal Matching Application */}
          <div style={{ padding: 12, borderTop: "1px solid var(--surface-border-strong)", display: "flex", gap: 8, background: "var(--surface-strong-to)" }}>
            <label htmlFor="portfolio-assistant-input" style={{ position: "absolute", width: 1, height: 1, padding: 0, margin: -1, overflow: "hidden", clip: "rect(0, 0, 0, 0)", whiteSpace: "nowrap", border: 0 }}>Ask the portfolio assistant</label>
            <input
              ref={inputRef}
              id="portfolio-assistant-input"
              type="text"
              maxLength={1000}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter") send(); }}
              placeholder="Ask about Parthi's engineering…"
              style={{
                flex: 1,
                padding: "8px 12px",
                borderRadius: 4,
                background: "var(--surface-from)",
                border: "1px solid var(--surface-border)",
                color: t.ink,
                fontSize: 13,
                fontFamily: "inherit",
                outline: "none",
                transition: "all 0.15s",
              }}
              onFocus={e => { e.currentTarget.style.borderColor = t.cobalt; }}
              onBlur={e => { e.currentTarget.style.borderColor = "var(--surface-border)"; }}
            />
            <button
              onClick={() => send()}
              disabled={!input.trim() || loading}
              className="btn-primary"
              style={{ padding: "8px 14px", opacity: (!input.trim() || loading) ? 0.5 : 1, cursor: (!input.trim() || loading) ? "not-allowed" : "pointer" }}
            >
              {loading ? <Loader2 size={13} style={{ animation: "spinS 1s linear infinite" }} /> : <Send size={13} />}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
