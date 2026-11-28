# Implementation Plan: Agentic-SDLC Orchestrator

## 1. Project Overview & Goal
Build a production-grade, open-source **Autonomous Multi-Agent SDLC Orchestrator** in Python. The system ingests a software feature request or bug report (e.g., from JIRA or GitHub Issues), orchestrates specialized agents (**Spec Agent**, **Coder Agent**, **QA Agent**, and **Debugger Agent**) via **LangGraph**, executes tools through a standardized **Model Context Protocol (MCP)** server, supports **Human-in-the-Loop (HITL)** approval gates, and features an **autonomous self-healing loop** where test failures auto-trigger code remediation before final merge.

---

## 2. Architecture & State Flow

```mermaid
graph TD
    User([User Issue / Feature Spec]) --> Router[Supervisor Node]
    Router --> SpecAgent[Spec & Architecture Agent]
    SpecAgent --> CodeAgent[Coder / Patch Agent]
    CodeAgent --> MCPServer[FastMCP Tool Server: File I/O, Git, PyTest, Playwright]
    MCPServer --> QAAgent[QA & Test Verification Agent]
    QAAgent -->|Tests Fail & Retry < 3| DebugAgent[Debugger / Self-Healing Agent]
    DebugAgent -->|Corrects Patch| CodeAgent
    QAAgent -->|Tests Pass / Max Retries Exceeded| HITL[Human-in-the-Loop Review Node]
    HITL -->|Approved| GitNode[Git Commit & PR Generator]
    HITL -->|Rejected| FeedbackNode[User Revision Loop]
    FeedbackNode --> CodeAgent
```

---

## 3. Recommended Project Directory Structure

```text
agentic-sdlc-orchestrator/
├── pyproject.toml
├── requirements.txt
├── .env.example
├── README.md
├── src/
│   ├── __init__.py
│   ├── state.py                  # LangGraph TypedDict / Pydantic state definition
│   ├── graph.py                  # LangGraph StateGraph assembly and routing edges
│   ├── config.py                 # LLM and environment settings (Claude / Azure OpenAI)
│   ├── agents/
│   │   ├── __init__.py
│   │   ├── supervisor.py         # Router / Planner node
│   │   ├── spec_agent.py         # Architecture & acceptance criteria generator
│   │   ├── coder_agent.py        # Code diff generator with structured outputs
│   │   ├── qa_agent.py           # Test execution & result analyzer
│   │   └── debugger_agent.py     # Root cause analyzer and patch corrector
│   ├── mcp/
│   │   ├── __init__.py
│   │   ├── server.py             # FastMCP server exposing workspace tools
│   │   └── client.py             # Client connector bridging LangGraph to FastMCP
│   └── utils/
│       ├── git_helper.py         # Git branch, commit, and diff parser
│       └── observability.py      # Langfuse / OpenTelemetry tracing setup
├── tests/
│   ├── test_state.py
│   ├── test_mcp_tools.py
│   └── test_graph_e2e.py
└── benchmarks/
    └── eval_sdlc.py              # Automated Ragas / DeepEval task success scoring
```

---

## 4. Key Dependencies (`requirements.txt`)

```text
langgraph>=0.2.20
langchain>=0.3.0
langchain-anthropic>=0.2.0
langchain-openai>=0.2.0
mcp>=1.0.0
fastmcp>=0.1.0
pydantic>=2.8.0
playwright>=1.46.0
pytest>=8.3.0
langfuse>=2.45.0
rich>=13.8.0
python-dotenv>=1.0.1
```

---

## 5. Implementation Steps for Antigravity Session

### Step 1: Environment & State Definition (`src/state.py`)
* Define the central `SDLCState` schema using `TypedDict` and `Annotated[list, add_messages]`:
  * `task_id: str`, `task_description: str`, `spec: Optional[str]`
  * `file_diffs: list[dict]`, `test_results: dict`
  * `iteration: int` (for loop limits), `error_logs: str`, `is_approved: bool`

### Step 2: Build the FastMCP Tool Server (`src/mcp/server.py`)
* Expose standard local workspace tools:
  * `@mcp.tool() async def read_file(path: str) -> str`
  * `@mcp.tool() async def write_patch(path: str, diff: str) -> bool`
  * `@mcp.tool() async def list_workspace_files(dir_path: str) -> list[str]`
  * `@mcp.tool() async def run_pytest_suite(test_path: str) -> dict`
  * `@mcp.tool() async def run_playwright_e2e(spec_path: str) -> dict`

### Step 3: Implement Agent Nodes (`src/agents/`)
* **`spec_agent.py`**: Ingests issue $\rightarrow$ creates step-by-step implementation & test spec.
* **`coder_agent.py`**: Consumes spec $\rightarrow$ inspects code via MCP $\rightarrow$ produces validated diff patches.
* **`qa_agent.py`**: Executes tests via MCP $\rightarrow$ parses JSON test output (pass/fail/trace).
* **`debugger_agent.py`**: Formulates fix instructions when QA fails.

### Step 4: Assemble LangGraph StateGraph (`src/graph.py`)
* Add all nodes to `StateGraph(SDLCState)`.
* Define conditional edge `should_retry_or_review`:
  * If tests pass $\rightarrow$ route to `hitl_review_node`.
  * If tests fail and `iteration < 3` $\rightarrow$ increment `iteration` and route to `debugger_agent`.
  * If tests fail and `iteration >= 3` $\rightarrow$ route to `hitl_review_node` with escalation warning.
* Add LangGraph `MemorySaver` or `SqliteSaver` checkpointer and `interrupt(value="approval_required")`.

### Step 5: CLI Runner & Langfuse Tracing (`src/main.py`)
* Interactive Rich CLI allowing users to provide an issue description, view real-time agent thoughts, review generated diffs, and type `[Y/n]` for HITL approval.
* Attach `CallbackHandler` for Langfuse to visualize step-by-step reasoning traces.

### Step 6: Benchmark & Evaluation (`benchmarks/eval_sdlc.py`)
* Create 5 synthetic coding tasks with intentional bugs.
* Measure and log metrics: Initial Pass Rate, Self-Healing Pass Rate, Average Token Consumption, and Execution Time.
