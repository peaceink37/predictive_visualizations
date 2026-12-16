# AGENTS.md

## 1. Project Context & Intent
- **System Purpose**: High-performance data visualization and interactive calculation platform handling massive datasets (up to multi-terabyte scales) with 60 FPS client-side rendering.
- **Core Domain**: Regional electricity generation, human genome, geometric visualizations, all visualizations editable, columnar data normalization, and spatial time-series analysis.
- **Core Strategy**: Separation of concerns between a highly optimized, deterministic Rust processing/rendering engine and a lightweight, structured orchestration layer.

## 2. Tech Stack Definitions
- **Frontend UI**: Next.js + Mantine (handles layout orchestration and visualization shell widgets).
- **Client Render/Math Engine**: Pure Rust compiled to WebAssembly (WASM) targeting WebGPU (`wgpu` crate) and HTML5 Canvas overlays via zero-copy shared memory boundaries.
- **Vector Math Library**: `glam` library leveraging SIMD hardware acceleration.
- **In-Memory Data Format**: Apache Arrow (IPC streams and RecordBatches for zero-copy memory layout parity between Rust and Python).
- **Backend API Layer**: Python + FastAPI (handles file ingestion, cloud routing, and metadata tracking).
- **Metadata Indexing / Pointer Database**: MongoDB (the "Librarian" for dataset slices, byte offsets, and local edit mutation chains).
- **Cold Storage Architecture**: Columnar Apache Parquet files stored natively in Google Cloud Storage (GCS).

## 3. Architectural Patterns & Data Lifecycle
### A. Ingestion to Storage
1. User uploads CSV/Excel datasets via Next.js.
2. Python/FastAPI service converts raw arrays into versioned, highly compressed Parquet files stored in GCS.
3. MongoDB logs spatial bounding boxes, tags, temporal markers, `file_uri`, and explicitly calculated `byte_offset` markers mapping to 4MB chunks.

### B. Read & Render Workflow (Zoom & Pan)
1. Frontend pans or changes a coordinate view bounds.
2. Fast query checks MongoDB to fetch relevant metadata tile pointers matching the view.
3. The Rust/WASM client engine uses these pointers to perform direct HTTP Range Requests against GCS/CDN, downloading *only* the specific 4MB byte-range column slices needed.
4. Fetched buffers are loaded directly into memory as Apache Arrow tables and mapped via zero-copy directly to WebGPU Storage Buffers.

### C. The Edit/Mutation Log (Rewind & Revert)
- **Do not rewrite heavy Parquet files on every keystroke.** All user modifications (e.g., placing a hypothetical new power plant) are treated as an Append-Only Delta Log.
- **Auto-Saves**: Debounced local mutations are periodically synchronized to MongoDB as delta items linked by node ID.
- **Hard Saves**: Triggered manually by user. The backend flushes and merges the original baseline Parquet file with the compiled MongoDB mutation log, writing a new versioned Parquet file to GCS.
- **Rewind/Revert**: Clears the localized operational memory slice or drops recent uncommitted database entries back to the original index marker.

## 4. Codebase Mapping & Naming Conventions
- **`libs/shared/engine-rs`**: Pure Rust computation core. Must remain free of conversational boilerplate and expose raw layout indexes.
- **`arrow_bridge`**: The internal name used to bridge zero-copy memory buffers, C-Data interfaces, or transport arrays cleanly between Python data normalization workflows and the Rust logic layer.
- **`canonical_core`**: The definitive module pattern managing normalized, accepted data states after stripping out LLM or chaotic web client edit variations.

## 5. Token Hygiene & Agent Execution Directives
To conserve context compute budget and ensure deterministic code synthesis, any agent interacting with this repo MUST strictly obey the following rules:

- **Strict Interface Binding**: Always reference fully typed boundaries (`TypeScript definitions`, `Rust types`, or `OpenAPI specs`) before modifying any inline block logic. Never guess structural payload shapes.
- **Omit Conversational Fluff**: Do not respond with introductory summaries, explanations of code mechanics, or conversational pleasantries. 
- **Enforced Diff Outputs**: Output code updates strictly in standard markdown blocks containing clear diffs or complete isolated file modifications. Formulate files using dense structured patterns (such as minified layout syntax or clean key-value bindings).
- **Testing Boundary Enforcements**: When writing integration tests via Playwright, do not rely on DOM assertions or sub-pixel visual rendering checks. Write tests against application states explicitly exposed from the Rust/WASM engine back to the browser's `window` object using `page.evaluate()` assertions matched against known dataset references.
