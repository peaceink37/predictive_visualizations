---
module: "api-backend"
framework: "FastAPI"
version_constraints:
  python: "^3.11"
  fastapi: "latest-pydantic-v2"
  pydantic: "^2.0"
  pyarrow: "latest"
  pymongo: "latest"
package_manager: "poetry"
architecture: "Schema-First / Context-Isolated"
---

# AGENTS.md — Backend API Configuration & Machine Context

## 1. Core Intent & Architectural System Context
[cite_start]This directory houses the high-performance Python/FastAPI backend API layer[cite: 2043]. [cite_start]It acts as the orchestration hub and **Canonical Dataset Layer** [cite: 2060][cite_start], standing between untrusted inputs (LLM generations, manual uploads, frontend edits) and the high-performance Rust/WASM calculation engine[cite: 2052]. 

### The Data Flow Contract
1. [cite_start]**Ingestion & Normalization:** Accept raw formats (CSV, Excel, JSON), instantly process them via **Pydantic/PyArrow**, and convert them into highly optimized, versioned column-oriented structures[cite: 2179, 2180].
2. [cite_start]**Persistence & Pointers:** Store the raw binary payloads as versioned datasets in GCP Cloud Storage[cite: 2181, 2193, 3546]. [cite_start]Use **MongoDB** strictly as the "Librarian" to store spatial/byte-level metadata indices, file pointers, and version history logs[cite: 2182, 2307, 2308].
3. [cite_start]**Stream Handshake:** Serve data to the client or Rust execution engine using binary-efficient formats via **Apache Arrow IPC streams** [cite: 1823, 2921][cite_start], enabling zero-copy memory transfers and granular HTTP Range Requests[cite: 1823, 2183, 2184].

---

## 2. Technical Stack Boundaries
AI agents must restrict implementations strictly to authorized packages. [cite_start]Do not introduce external dependencies without explicit confirmation[cite: 1828].

* [cite_start]**API Framework:** `fastapi` (Utilize micro-routers exclusively)[cite: 1985].
* [cite_start]**Data Validation:** `pydantic` (Pydantic models are the absolute source of truth for types)[cite: 1978].
* [cite_start]**Data Manipulation & Columnar Core:** `pyarrow` (For Arrow Tables, RecordBatches, and IPC streaming)[cite: 2184, 3145].
* [cite_start]**Database Client:** `pymongo` (Indexed document mappings; keep data manipulation queries optimized for RAM operations)[cite: 2311].
* **Dependency Management:** `poetry`

---

## 3. Mandatory Implementation Constraints & Rules

### Schema-First Development (Token Filtering)
* [cite_start]**Deterministic Contract:** Never write router endpoints or business logic before locking down the database or payload shape[cite: 1979]. 
* [cite_start]**Pydantic Enforcement:** Modify or generate Pydantic schemas first (e.g., inside `src/schemas/`)[cite: 1980]. [cite_start]Allow FastAPI to automatically derive the OpenAPI schemas from these Pydantic models to save context window tokens[cite: 1981, 1982].

### Radical Context Isolation (Endpoint Chunking)
* **No Monoliths:** Never write monolithic route controllers. [cite_start]Every domain asset (e.g., `users`, `datasets`) must live in its own micro-router file under `src/routers/`[cite: 1984, 1985].
* [cite_start]When executing an implementation task, agents must restrict context solely to the targeted router chunk, its accompanying Pydantic schema, and the mock datastore interface[cite: 1986, 1987].

### Data Truth Split
* [cite_start]**No Heavy DB Payloads:** MongoDB documents must **never** hold actual dataset bodies, genomic arrays, or continuous timeseries chunks[cite: 2307]. [cite_start]They must store only the `file_uri`, `version_id`, and exact spatial/byte-range descriptions (e.g., `byte_offset`, `byte_length`)[cite: 2182, 2308, 2313].
* [cite_start]**Compound Indexing:** Ensure every metadata query targeting a dataset slice relies on a pre-defined compound index key (e.g., `{"dataset_id": 1, "node_id": 1}`) to keep operational lookups under millisecond windows[cite: 2310, 2311].

---

## 4. Test-Driven Development (TDD) Protocols
[cite_start]AI agents must validate all route changes, validation logic, and query behaviors using the following structure before marking a task complete[cite: 1843]:

### Test Implementation Matrix
* Write isolated tests using `pytest` inside the target module's testing suite.
* [cite_start]Enforce the use of central **Mock Factories** rather than defining ad-hoc mock payloads per test file[cite: 1844, 2164].

| Feature Target | Input State / Mock Variant | Expected Behavior | Edge Case / Failure Mode |
| :--- | :--- | :--- | :--- |
| **Schema Ingestion** | Raw stream chunk | Validated Pydantic parse to Arrow Table | Malformed column schema throws strict `422 Unprocessable Entity` response. |
| **Metadata Indexing** | Spatial query / Cache Miss | [cite_start]Rapid Mongo RAM index retrieval [cite: 2311] | [cite_start]Unpartitioned block triggers JIT worker fallback sequence gracefully[cite: 3100]. |
| **IPC Streaming** | Target payload request | Native Arrow RecordBatch byte stream | Broken pipeline streams error-bounded Option payload instead of a hard panic. |

### Automation Directives
* [cite_start]Every single backend file mutation must be verified by executing syntax checkers and the full test suite[cite: 1852].
* [cite_start]**Strict AI Instruction:** Omit conversational fluff, pleasantries, introductory statements, or generic prose commentary when writing status updates back to the terminal execution pipeline[cite: 1855, 1999]. [cite_start]Return only structured execution results and diff blocks[cite: 1856, 2000].

---

## 5. Critical Verification Commands
Agents must execute these exact tasks in the directory context to validate their work:

* **Install Dependencies:** `poetry install`
* **Validate Syntax & Linting:** `poetry run ruff check .`
* **Execute Backend Unit Tests:** `poetry run pytest`
* **Run Local Server:** `poetry run uvicorn src.main:app --reload`
