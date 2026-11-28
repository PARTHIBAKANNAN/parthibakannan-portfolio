# Implementation Plan: J.A.R.V.I.S. 2.0 Desktop Autonomous Agent

## 1. Project Overview & Goal
Transform the **J.A.R.V.I.S.** desktop assistant from a reactive PyQt GUI voice wrapper into an **Autonomous OS Desktop Agent**. J.A.R.V.I.S. 2.0 uses **LangGraph** for multi-step reasoning, connects to a **Local FastMCP Server** for native Windows OS automation (launching applications, controlling media, searching local files, executing bash/PowerShell, and automating browser tasks), incorporates **Dual Cognitive Engine Fallback** (Google Gemini 3.6 Flash $\rightarrow$ Local Ollama), and stores user preferences in a persistent **SQLite Memory Graph**.

---

## 2. Architecture & Reasoning Flow

```mermaid
graph TD
    VoiceInput[Voice / VAD / Hotkey Trigger] --> Transcribe[Faster-Whisper STT]
    Transcribe --> JarvisPlanner[J.A.R.V.I.S. LangGraph Planner Node]
    JarvisPlanner --> MemoryCheck[SQLite Context & Preference Memory Node]
    MemoryCheck --> ToolRouter[MCP Tool Router Node]
    ToolRouter --> LocalMCP[Local System FastMCP Server]
    LocalMCP -->|Shell| OSProcessTool[Windows Shell / App Launcher Tool]
    LocalMCP -->|Files| FileSearchTool[Local Deep File Search Tool]
    LocalMCP -->|Web| BrowserTool[Playwright Headless Browser Tool]
    ToolRouter -->|Tool Output| ReflectionNode[Reflection & Verification Node]
    ReflectionNode -->|Success| VoiceOut[Edge-TTS Audio Response + PyQt HUD]
    ReflectionNode -->|Retry Needed| JarvisPlanner
    JarvisPlanner -.->|Network Offline| OllamaFallback[Local Ollama Qwen 2.5 Failover]
```

---

## 3. Directory Structure (Additions to Existing Repo)

```text
JARVIS/
├── core/
│   ├── agent/
│   │   ├── __init__.py
│   │   ├── state.py              # JarvisAgentState (query, intent, memory, tool_stack)
│   │   ├── graph.py              # LangGraph Desktop Planner StateGraph
│   │   ├── router.py             # Dual Engine (Gemini Flash -> Ollama fallback)
│   │   ├── memory.py             # SQLite semantic & key-value episodic memory
│   │   └── nodes/
│   │       ├── planner.py        # Intent decomposition & task planning
│   │       ├── executor.py       # Tool execution dispatcher
│   │       └── reflector.py      # Verification of OS action completion
│   ├── mcp/
│   │   ├── os_server.py          # FastMCP server for Windows OS automation
│   │   └── tools/
│   │       ├── app_control.py    # Launch apps, kill tasks, focus window
│   │       ├── file_system.py    # Search desktop, read docs, parse clipboard
│   │       └── web_browser.py    # Playwright browser automation
│   ├── voice/
│   │   ├── stt.py                # Faster-Whisper with Voice Activity Detection (VAD)
│   │   └── tts.py                # Fast Edge-TTS streaming synthesis
│   └── ui/
│       └── hud.py                # PyQt6 Arc Reactor UI (connected via QtSignals)
├── main.py
└── requirements.txt
```

---

## 4. Key Dependencies (`requirements.txt`)

```text
langgraph>=0.2.20
langchain-google-genai>=2.0.0
langchain-ollama>=0.1.0
fastmcp>=0.1.0
pydantic>=2.8.0
faster-whisper>=1.0.0
edge-tts>=6.1.12
pyqt6>=6.7.0
playwright>=1.46.0
psutil>=6.0.0
pyautogui>=0.9.54
```

---

## 5. Implementation Steps for Antigravity Session

### Step 1: Build the Local Windows FastMCP Server (`core/mcp/os_server.py`)
* Implement core tools decorated with `@mcp.tool()`:
  * `launch_application(app_name: str) -> str`: Searches Windows Start Menu/Registry and launches process.
  * `manage_system(action: Literal["volume_up", "volume_down", "lock_screen", "sleep", "get_battery"]) -> str`.
  * `search_local_files(query: str, directory: str = "Desktop") -> list[str]`.
  * `browse_web_page(url: str, extract_selector: Optional[str] = None) -> str`: Uses Playwright to retrieve clean markdown content.

### Step 2: Implement Dual Cognitive Engine Router (`core/agent/router.py`)
* Wrap LLM invocation with a health-check circuit breaker:
  * Attempt **Google Gemini 3.6 Flash** (fast response, large context).
  * On timeout or internet disconnection, seamlessly failover to local **Ollama (`qwen2.5:7b` or `llama3.2:3b`)**.

### Step 3: LangGraph Desktop Planner (`core/agent/graph.py`)
* Construct the `StateGraph` with nodes:
  1. `intent_planner`: Determines whether the request is conversational or an OS action.
  2. `tool_dispatcher`: Invokes the FastMCP server tools sequentially or in parallel.
  3. `action_verifier`: Confirms that the requested window opened or the target file was found.
  4. `response_formatter`: Prepares a concise 1-sentence voice-friendly answer.

### Step 4: Long-Term Episodic Memory (`core/agent/memory.py`)
* Use SQLite with `sqlite-vec` or simple keyword-weighted tables to remember:
  * User preferences (e.g., *"My favorite code editor is VS Code"*, *"Default music player is Spotify"*).
  * Frequent paths and alias definitions.

### Step 5: PyQt6 HUD Integration (`core/ui/hud.py` & `main.py`)
* Connect LangGraph step transitions to PyQt signals to update the Arc Reactor HUD animation state (`IDLE` $\rightarrow$ `LISTENING` $\rightarrow$ `THINKING` $\rightarrow$ `EXECUTING_TOOL` $\rightarrow$ `SPEAKING`).
