---
name: parquet-io-handling
description: Low-latency Rust/WASM handling for Apache Arrow and Parquet buffer workflows, context ingestion, AST parsing, and wasm32 build verification. Use for work inside libs/wasm that needs parser-safe context boundaries, zero-copy memory layout guidance, or WASM toolchain checks.
---

# Skill & Tool Primitives

## Parser Exclusion Contract
- Do not traverse, parse, summarize, index, or read file contents under `./libs/wasm/wasm_engine/target/`.
- Do not traverse, parse, summarize, index, or read file contents under `./libs/wasm/wasm_engine/pkg/`.
- Treat both directories as generated output. Use source files and typed interfaces outside those paths as parser inputs.

## Parquet I/O Handling
Use direct pointer-based mappings between Apache Arrow arrays and Parquet-derived buffers compiled to WebAssembly. Keep high-density arrays zero-copy across Rust, WASM linear memory, and JavaScript views.

### Verification Steps
1. Ensure the Rust target is set to `wasm32-unknown-unknown`.
2. Map data buffers using direct pointers to skip serialization overhead.

```rust
pub fn map_parquet_buffer(ptr: *const u8, len: usize) {
    // Zero-copy abstraction layer
}
```

## Context Ingest Primitive
Use fast sequential memory mapping or bulk loading of context datasets within the WASM engine.

### Verification Steps
1. Verify the byte alignment of the input buffer.
2. Ensure chunk slices do not cross memory allocation boundaries.

```rust
pub fn ingest_context_chunk(ptr: *const u8, len: usize) -> Result<(), &'static str> {
    // High-throughput context ingestion logic
    Ok(())
}
```

## AST Generation
Use WASM-accelerated syntax tree parsing for source indexing and AST metadata extraction, while respecting the parser exclusion contract above.

### Verification Steps
1. Parse sample source code blocks into AST nodes.
2. Confirm tokenization avoids redundant heap allocations.

```rust
pub fn parse_ast(source_code: &str) -> Vec<u8> {
    // Accelerated parsing logic returning serialized AST payload
    Vec::new()
}
```

## WASM Toolchain
Use target-specific compilation flags and optimization settings for Rust/WASM builds.

### Verification Steps
1. Verify profile configuration for target production releases.
2. Enforce SIMD vectorization and panic-to-abort behavior.

```toml
[profile.release]
opt-level = "z"
lto = true
codegen-units = 1
panic = "abort"
```
