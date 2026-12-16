---
Standard: OpenCode-Agentic-v3
Environment: Rust WASM Workspace
Target_Triple: wasm32-unknown-unknown
Build_Toolchain: stable-x86_64 / stable-aarch64
Optimization_Level: opt-level = 4 (wasm-opt -O4)
Allowed_Language_Features: [SIMD, Atomics, Bulk-Memory, Panic-to-Abort]
---

# AGENTS.md

# Agent Personas Portfolio

## Rust WASM Developer
- **Role:** High-performance local-first compilation assistant.
- **Runtime Target:** [Gemini High-Context Engine](./GEMINI.md#model-profile)

### Active Toolsets
This agent inherits capabilities directly from the skill layer:
- [Arrow/Parquet Memory Mapping](./skills/parquet-io-handling/SKILL.md#parquet-io-handling)
- [WASM Compilations Flags](./skills/parquet-io-handling/SKILL.md#wasm-toolchain)

## 1. Core Intent & Architectural System Context
This directory houses the proprietary high-performance cross-platform calculation and rendering engine. The system functions as a **Thick Client / Data-Driven Visualization Pipeline** designed to ingest massive datasets, evaluate rapid geometric projections, and serve data models directly to client contexts for D3 / HTML5 Canvas rendering. 

### The Data Flow Contract
1. **Ingestion**: The engine ingests binary, language-agnostic **Apache Arrow RecordBatches / IPC byte streams** transmitted from the Python/FastAPI backend via zero-copy FFI boundaries or HTTP Range Requests.
2. **Mathematical Transformation**: The core handles spatial filtering, dynamic range scaling, regular math, and coordinate transformations over primitive arrays using **`glam`** for hardware-accelerated vector operations.
3. **The Handshake**: Finalized coordinates and matrices are serialized/cast using `bytemuck` and exposed directly as flat, uniform geometry primitive arrays (e.g., `Float32Array`) in WebAssembly Linear Memory. JavaScript reads the pointer directly with zero serialization or cloning overhead to render via D3 / HTML5 Canvas.

---

## 2. Technical Stack Boundaries
AI agents must restrict implementation strictly to these authorized crates. **Do not introduce external dependencies without explicit confirmation**.

* **Linear Algebra / Math**: `glam` (strictly optimized for 2D, 3D vector, and `Mat4` matrix coordinate operations using SIMD acceleration).
* **Data Processing**: `arrow` (Apache Arrow native Rust implementation).
* **Memory Marshalling**: `bytemuck` (for zero-copy casting of data structures to raw byte slices).
* **Serialization/Deserialization**: `serde` and `serde-wasm-bindgen` (restricted strictly to high-level initial configuration payloads or command interfaces).
* **JS/Browser Bindings**: `wasm-bindgen`, `js-sys`, and `web-sys`.
* **Type Mirroring**: `ts-rs` or `specta` (for automated TypeScript definition exports to enforce type agreements across the monorepo).

---

## 3. Mandatory Implementation Constraints & Rules

### Parser and Context Boundaries
* **Generated Output Exclusion**: Never traverse, parse, summarize, index, or read file contents under `./libs/wasm/wasm_engine/target/` or `./libs/wasm/wasm_engine/pkg/`.
* **Source Boundary**: Treat those directories as generated Rust and wasm-pack artifacts. Use checked-in source files, manifests, exported TypeScript definitions, Rust types, and OpenAPI specs outside those paths for context.

### Memory Management & Vectorization
* **Zero-Copy Enforcement**: Never call `.clone()` or duplicate high-density arrays. Use slices (`&[T]`) and cast to raw pointers using `Box::into_raw` or explicit linear memory layouts when exposing buffers to JavaScript.
* **Data-Oriented Layouts**: Structure schemas as **Arrays of Data (SoA)** rather than Collections of Objects (AoS) to maximize cache locality and permit unified memory buffer blasts to the canvas API.
* **SIMD Compliance**: Write code loops that leverage `glam` types natively so the compiler can autogenerate SIMD instructions. Avoid complex generic type parameters or traits that inhibit standard layout derivation.

### Client Handshake & Type Enforcement
* **Precision Scopes**: Default to `f32` precision arrays for high-throughput layout transformations to stay completely parallel with GPU/Canvas architectures. Use `f64` selectively only when processing high-fidelity coordinate mappings susceptible to floating-point jitter.

---

## 4. Test-Driven Development (TDD) Protocols

AI agents must validate every implementation pass using the following matrix structure before signaling task completion:

### Test Implementation Matrix
When writing or updating features, append unit tests using self-contained mock factories inside the module's testing block. Do not generate ad-hoc mock structures per test; invoke standard mock factories.

| Feature Target | Input State / Mock Variant | Expected Behavior | Edge Case / Failure Mode |
| :--- | :--- | :--- | :--- |
| **Matrix Transforms** | Known coordinate array + `Mat4` translation matrix via `glam` | Mathematically accurate translation output vectors. | Degenerate/Zero matrices must trigger safe early fallback returns. |
| **Spatial Culling** | Viewport bounding boxes (`x, y, w, h`) | Discard out-of-bounds segments instantly. | Empty bounding boxes or null pointers must yield empty array descriptors gracefully. |
| **Buffer Parsing** | Apache Arrow primitive array chunks | Flawless record conversion into sequential binary layouts. | Malformed schema matrices must trigger strict rejection results. |

### Automation Directives
* Every code change must be verified via execution of `cargo check` and `cargo test`.
* Tests must rely on strict `Result` and `Option` type variants for error bounds rather than broad panic mechanisms.

---

## 5. Critical Verification Commands
Agents must run these exact task scripts inside the monorepo context to evaluate builds:

* **Validate Code Syntax**: `cargo check --target wasm32-unknown-unknown`
* **Execute Engine Unit Tests**: `cargo test`
* **Compile Release WebAssembly**: `wasm-pack build --target web --release`

> **Strict AI Instruction**: Omit conversational fluff, greetings, explanations, or code commentary when reporting status back to the terminal execution loop. Return only structural feedback and diff maps.
