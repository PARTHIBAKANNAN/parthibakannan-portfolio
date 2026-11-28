# Implementation Plan: PulseHunter & NUKEBOX Agentic AI Upgrade

## 1. Project Overview & Goal
Elevate **PulseHunter** and **NUKEBOX (OptionsSimulator)** from a real-time quant scanner into an **Autonomous Multi-Agent Market Sentinel & Risk Arbitrage System**. The system runs parallel LangGraph agents (**News/Catalyst Agent**, **Technical & Greeks Agent**, and **Risk Validator Agent**), uses a **FastMCP Financial Tool Server** for heavy mathematical and live data operations, outputs strict Pydantic trade proposals, and enforces **Telegram-based Human-in-the-Loop (HITL)** risk approval gates before logging simulated executions to Supabase.

---

## 2. Architecture & Multi-Agent Flow

```mermaid
graph TD
    Trigger[Market Feed 250ms / Pre-Market 08:50 AM IST] --> Supervisor[Market Sentinel Supervisor]
    Supervisor --> NewsAgent[News & Catalyst Agent: Web & RSS MCP]
    Supervisor --> QuantAgent[Greeks & Technical Agent: ORB & IV Tools]
    NewsAgent & QuantAgent --> Synthesizer[Signal Synthesis Node]
    Synthesizer --> RiskGate[Risk Validator: Delta/Gamma Bounds & SL/TP Rules]
    RiskGate -->|Pass Risk Checks| TelegramHITL[Telegram Bot HITL Gate: Approve / Reject]
    RiskGate -->|Violates Risk| RejectLog[Supabase Audit: Rejected]
    TelegramHITL -->|User Approves| ExecNode[Simulated Order Execution & Supabase Log]
    TelegramHITL -->|User Rejects| AuditLog[Supabase Audit: Dismissed]
```

---

## 3. Directory Structure (Additions to Existing Repo)

```text
TradeDashBoard / OptionsSimulator
├── backend/
│   ├── app/
│   │   ├── agent/                     # NEW: Agentic AI Subsystem
│   │   │   ├── __init__.py
│   │   │   ├── state.py              # Financial Agent State (Tick, Signal, Greeks, TradePlan)
│   │   │   ├── graph.py              # LangGraph Market Sentinel Assembly
│   │   │   ├── agents/
│   │   │   │   ├── supervisor.py     # Task dispatcher
│   │   │   │   ├── news_agent.py     # Pre-market news & macro catalyst analyzer
│   │   │   │   ├── quant_agent.py    # ORB, Intraday RS, and Options Greeks evaluator
│   │   │   │   └── risk_agent.py     # Stop-loss, max capital allocation & trap filtering
│   │   │   ├── mcp/
│   │   │   │   ├── fin_server.py     # FastMCP server for in-memory Greeks and FYERS ticks
│   │   │   │   └── fin_client.py     # Client bridge for LLM tool calling
│   │   │   ├── hitl/
│   │   │   │   └── telegram_gate.py  # Telegram interactive webhook/polling HITL
│   │   │   └── schemas.py            # Pydantic structured output models (TradeSignal, RiskScore)
│   │   ├── main.py                   # FastAPI app (integrates agent triggers)
│   │   └── ... (existing backend code)
```

---

## 4. Key Dependencies (`requirements.txt`)

```text
langgraph>=0.2.20
langchain-google-genai>=2.0.0
langchain-openai>=0.2.0
fastmcp>=0.1.0
pydantic>=2.8.0
python-telegram-bot>=21.0.0
supabase>=2.7.0
scipy>=1.13.0
numpy>=1.26.0
langfuse>=2.45.0
```

---

## 5. Implementation Steps for Antigravity Session

### Step 1: Pydantic Schemas & State (`backend/app/agent/state.py` & `schemas.py`)
* Define `TradeProposal` schema:
  * `symbol: str`, `instrument: str` (e.g. `NIFTY 24500 CE`)
  * `action: Literal["BUY_CALL", "BUY_PUT", "SKIP_TRAP"]`
  * `entry_price: float`, `stop_loss: float`, `take_profit: float`
  * `greeks: dict` ($\Delta, \Gamma, \Theta, \mathcal{V}$), `confidence_score: float` (0.0 to 1.0)
  * `rationale: str` (1-2 sentence evidence citation)
* Define LangGraph `SentinelState` holding instrument list, market telemetry, subagent findings, and HITL status.

### Step 2: Build the Financial FastMCP Server (`backend/app/agent/mcp/fin_server.py`)
* Expose calculation tools:
  * `@mcp.tool() def calculate_black_scholes_greeks(spot: float, strike: float, t_years: float, r: float, iv: float, option_type: str) -> dict`
  * `@mcp.tool() def compute_orb_breakout(candles: list[dict], timeframe: str) -> dict`
  * `@mcp.tool() def fetch_news_sentiment(symbol: str) -> list[dict]`

### Step 3: Implement LangGraph Multi-Agent Nodes (`backend/app/agent/agents/`)
* **`news_agent.py`**: Queries macroeconomic headlines and company filings $\rightarrow$ assigns sentiment score (-1.0 to +1.0).
* **`quant_agent.py`**: Consumes live candle metrics $\rightarrow$ runs tool calls to compute Greeks and relative strength.
* **`risk_agent.py`**: Cross-validates whether the proposed risk-reward meets standard portfolio criteria ($\ge 1:2$) and filters false breakouts (`SKIP_TRAP`).

### Step 4: Telegram Interactive HITL Gate (`backend/app/agent/hitl/telegram_gate.py`)
* When `risk_agent` validates a high-probability trade:
  1. Agent state is checkpointed in memory.
  2. Sends an inline Telegram keyboard: `[ 🟢 APPROVE EXECUTION ]` | `[ 🔴 DISMISS ]`.
  3. Pauses LangGraph execution until webhook callback receives user response.
  4. If approved, logs transaction to Supabase and broadcasts WebSocket alert to frontend.

### Step 5: Integration with FastAPI WebSocket Loop (`backend/app/main.py`)
* Connect the trigger: During market hours (09:15–15:30 IST), when Intraday RS > 70 and ORB breakout occurs, dispatch the asynchronous LangGraph sentinel.
* Stream real-time agent reasoning thoughts to the React frontend UI via the existing WebSocket channel.
