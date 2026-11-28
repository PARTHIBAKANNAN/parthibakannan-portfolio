# Implementation Plan: TheraBot 2.0 Clinical Guardrailed Agent

## 1. Project Overview & Goal
Upgrade **TheraBot** from a conversational wellness prototype into an **Autonomous Clinical Guardrailed Agent**. TheraBot 2.0 integrates **Llama-Guard / Crisis Detection Guardrails** to intercept self-harm and high-risk prompts, **Parent-Document Clinical RAG** for accurate retrieval of Cognitive Behavioral Therapy (CBT) protocols, **LangGraph State Management** to track emotional trajectory across sessions, and **Autonomous Dynamic Tool Execution** that triggers interactive frontend widgets (Somatic body tension heatmaps, 432Hz harmonic soundscapes, and guided breathing exercises).

---

## 2. Architecture & Safety Flow

```mermaid
graph TD
    UserInput[User Voice / Text Message] --> GuardrailNode[Safety & Crisis Guardrail Node]
    GuardrailNode -->|Crisis / Self-Harm Triggered| EmergencyNode[1-Touch Panic SOS & Hotline Dispatch]
    GuardrailNode -->|Safe Prompt| PlannerNode[TheraBot LangGraph Cognitive Core]
    PlannerNode --> ClinicalRAG[Clinical CBT Knowledge Base: Parent-Document RAG]
    PlannerNode --> EmotionalTracker[Emotional Trajectory & Session Memory Node]
    ClinicalRAG & EmotionalTracker --> ToolRouter[Autonomous Tool Invocation Node]
    ToolRouter -->|Tool 1: Breathing Exercise| BreathWidget[Frontend Breathing Circle Trigger]
    ToolRouter -->|Tool 2: Somatic Tension| SomaticWidget[Interactive Body Heatmap Trigger]
    ToolRouter -->|Tool 3: Soundscape| AudioWidget[432Hz Binaural Harmonic Player]
    ToolRouter --> OutputSynthesizer[Calibrated Soothing Voice & Text Response]
```

---

## 3. Directory Structure (Additions to Existing Repo)

```text
therabot/
├── backend/
│   ├── app/
│   │   ├── agent/
│   │   │   ├── __init__.py
│   │   │   ├── state.py              # TheraBotState (messages, emotional_state, risk_flag, tool_calls)
│   │   │   ├── graph.py              # LangGraph Safe Conversation Flow
│   │   │   ├── guardrails/
│   │   │   │   ├── safety_eval.py    # Llama-Guard / regex crisis classifier
│   │   │   │   └── emergency_info.py # Verified mental health helpline directories
│   │   │   ├── rag/
│   │   │   │   ├── parent_doc_retriever.py # Hierarchical CBT protocol vector retrieval
│   │   │   │   └── cbt_corpus/       # Evidence-based psychology & grounding manuals
│   │   │   ├── tools/
│   │   │   │   ├── wellness_tools.py # Dynamic tool declarations (Breathe, Somatic, Journal)
│   │   │   │   └── audio_tools.py    # Soundscape & frequency generator triggers
│   │   │   └── memory/
│   │   │       └── session_store.py  # MongoDB Atlas conversation & emotional trend store
│   │   ├── main.py                   # FastAPI backend
│   │   └── ...
```

---

## 4. Key Dependencies (`requirements.txt`)

```text
langgraph>=0.2.20
langchain-google-genai>=2.0.0
langchain-community>=0.3.0
pydantic>=2.8.0
pymongo>=4.8.0
fastapi>=0.112.0
uvicorn>=0.30.0
scikit-learn>=1.5.0
```

---

## 5. Implementation Steps for Antigravity Session

### Step 1: Safety & Crisis Guardrail Node (`backend/app/agent/guardrails/safety_eval.py`)
* Implement a pre-execution safety filter that runs before any generative LLM call:
  * Classifies user input against crisis thresholds (self-harm, acute distress).
  * If triggered: Bypasses open conversation and immediately routes to `emergency_node` providing supportive intervention scripts, emergency numbers, and UI alert triggers.

### Step 2: Parent-Document Clinical RAG (`backend/app/agent/rag/parent_doc_retriever.py`)
* Ingest CBT grounding manuals (5-4-3-2-1 technique, progressive muscle relaxation, cognitive restructuring).
* Split into parent chunks (full techniques) and child chunks (small 100-token search vectors).
* When a specific distress type is detected (e.g. panic vs rumination), retrieve the full protocol to give the LLM grounded step-by-step instructions.

### Step 3: LangGraph Agent & Tool Router (`backend/app/agent/graph.py`)
* Construct the `StateGraph` with explicit tool nodes:
  * `trigger_breathing(pattern: str = "4-7-8", duration_seconds: int = 60)`
  * `log_cbt_thought(distortion_type: str, automatic_thought: str, rational_response: str)`
  * `update_somatic_tension(body_region: str, tension_level: int)`
  * `play_harmonic_frequency(freq_hz: int = 432, soundscape_type: str = "rain_forest")`

### Step 4: MongoDB Atlas Session State & Trend Tracking (`backend/app/agent/memory/session_store.py`)
* Store persistent emotional trajectory data (e.g., initial anxiety level 8/10 $\rightarrow$ post-session anxiety level 4/10).
* Enable cross-session recall so the agent can reference previous sessions (e.g., *"Last time we practiced the 4-7-8 breathing when work was overwhelming—shall we do that today?"*).

### Step 5: Frontend WebSocket / SSE Stream Integration
* Stream structured JSON payloads to the React frontend containing both the conversational audio/text and action flags:
  ```json
  {
    "message": "Let's take a moment to center yourself together.",
    "agent_action": { "type": "BREATHE", "pattern": "4-7-8", "cycles": 4 },
    "audio_stream_url": "/api/v1/voice/stream/chunk_1.mp3"
  }
  ```
