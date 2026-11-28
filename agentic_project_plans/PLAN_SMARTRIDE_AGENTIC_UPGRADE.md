# Implementation Plan: SmartRide Chennai 2.0 Multi-Agent Mobility System

## 1. Project Overview & Goal
Elevate **SmartRide Chennai (BikeRideShare)** from a route-matching web app into an **Autonomous Multi-Agent Urban Dispatch & Fleet Mobility System**. SmartRide 2.0 coordinates three specialized agents via **LangGraph**: a **Corridor Matching Agent** (vector route overlap along Chennai IT corridors like OMR and GST Road), a **Dynamic Pricing & Carbon Offset Agent**, and a **Safety & Verification Agent** (Pink Ride verification and emergency SOS routing), utilizing an **OSRM Geospatial FastMCP Server** for real road polylines and zero API billing.

---

## 2. Architecture & Multi-Agent Dispatch Flow

```mermaid
graph TD
    RideRequest[Rider / Driver Ride Request] --> DispatchSupervisor[Dispatch Supervisor Node]
    DispatchSupervisor --> CorridorAgent[Corridor Vector Matching Agent]
    DispatchSupervisor --> PricingAgent[Dynamic Pricing & Carbon Offset Agent]
    DispatchSupervisor --> SafetyAgent[Safety & Pink Ride Verification Agent]
    
    CorridorAgent --> OSRM_MCP[FastMCP Geospatial Server: OSRM Routing & Detour Calc]
    
    CorridorAgent & PricingAgent & SafetyAgent --> MatchSynthesizer[Match Evaluation & Scoring Node]
    MatchSynthesizer -->|Overlap Score >= 80% & Safe| DispatchProposal[Pydantic Ride Match Proposal]
    MatchSynthesizer -->|Overlap Score < 80%| PoolQueue[Queue for Secondary Corridor Grouping]
    
    DispatchProposal --> PushNotification[WebPush / SMS Dispatch to Rider & Driver]
```

---

## 3. Directory Structure (Additions to Existing Repo)

```text
BikeRideShare/
├── backend/
│   ├── app/
│   │   ├── agent/
│   │   │   ├── __init__.py
│   │   │   ├── state.py              # MobilityState (rides, corridor_id, matches, pricing)
│   │   │   ├── graph.py              # LangGraph Dispatch Supervisor Graph
│   │   │   ├── agents/
│   │   │   │   ├── corridor_agent.py # Vector polyline overlap & detour calculator
│   │   │   │   ├── pricing_agent.py  # Fair cost-share split & carbon credit estimator
│   │   │   │   └── safety_agent.py   # Pink ride validation & SOS emergency router
│   │   │   └── mcp/
│   │   │       ├── osrm_server.py    # FastMCP server for OSRM turn-by-turn routing
│   │   │       └── geo_tools.py      # Haversine distance, bounding box & spatial math
│   │   ├── main.py                   # Flask RESTX / FastAPI backend
│   │   └── ...
```

---

## 4. Key Dependencies (`requirements.txt`)

```text
langgraph>=0.2.20
langchain-google-genai>=2.0.0
fastmcp>=0.1.0
pydantic>=2.8.0
geopy>=2.4.1
shapely>=2.0.5
psycopg2-binary>=2.9.9
requests>=2.32.0
```

---

## 5. Implementation Steps for Antigravity Session

### Step 1: Geospatial FastMCP Server (`backend/app/agent/mcp/osrm_server.py`)
* Expose open-source routing tools:
  * `@mcp.tool() def calculate_osrm_route(start_lat: float, start_lon: float, end_lat: float, end_lon: float) -> dict`: Returns road distance, duration, and GeoJSON polylines.
  * `@mcp.tool() def compute_detour_ratio(driver_route: list[tuple], rider_pickup: tuple, rider_drop: tuple) -> float`: Calculates extra distance added to driver.

### Step 2: Corridor Matching Agent (`backend/app/agent/agents/corridor_agent.py`)
* Compares driver travel trajectories against active rider requests across key Chennai hubs (Tidel Park, SIPCOT Siruseri, Guindy, Sholinganallur).
* Scores overlap using vector cosine similarity of directional road segments. Matches with $\ge 80\%$ overlap and $< 5\text{ min}$ detour are approved.

### Step 3: Dynamic Pricing & Green Incentive Agent (`backend/app/agent/agents/pricing_agent.py`)
* Calculates transparent shared fares based on saved fuel and traffic density.
* Outputs estimated grams of $CO_2$ emissions avoided and allocates green badges to user profiles.

### Step 4: Safety & Pink Ride Verification Agent (`backend/app/agent/agents/safety_agent.py`)
* Handles gender-verified matching for female commuters (*Pink Rides*).
* Monitors trip telemetry: If an active ride deviates from the scheduled corridor by $> 1.5\text{ km}$, triggers automatic SMS check-in and 1-tap 112 SOS police dispatch.

### Step 5: LangGraph Dispatch Graph Assembly (`backend/app/agent/graph.py`)
* Connects the parallel agent outputs into a unified `RideProposal` Pydantic model:
  ```python
  class RideProposal(BaseModel):
      driver_id: str
      rider_id: str
      corridor_name: str
      overlap_percentage: float
      detour_minutes: float
      fare_share_inr: float
      co2_saved_kg: float
      safety_cleared: bool
  ```
