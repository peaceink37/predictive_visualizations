# Gemini Engine Strategy

## Model Profile
- **Engine:** `gemini-1.5-pro-preview` / `gemini-2.0-flash`
- **Temperature:** 0.2
- **Base Context Window:** 1M tokens

## Authorized Agent Personas
The engine is mapped to the following operational roles defined in the global layout:
- [Data Architect Persona](./AGENTS.md#data-architect)
- [Local-First Engineering Agent](./AGENTS.md#rust-wasm-developer)

## Global Skill Injectors
Core executable primitives initialized on session boot:
- [Context Aggregator Tool](./skills/parquet-io-handling/SKILL.md#context-ingest-primitive)
- [Ast Parsing Toolkit](./skills/parquet-io-handling/SKILL.md#ast-generation)
