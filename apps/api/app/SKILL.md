---
name: app
description: TODO - add skill description
module: "api-backend-skills"
target_path: "predictive_visualizations/apps/api/app"
token_saving_metric: "95%"
isolation_strategy: "Feature-Sliced Schema Routing"
---

# SKILL.md — Router Expansion & Refactoring Routine

This document defines the strict, repeatable machine routine for decomposing `main.py` and implementing clean, context-isolated endpoint slices for Users and Datasets.

## 1. Target Directory Topology Matrix

When expanding endpoints, the agent must enforce the following explicit structure within `predictive_visualizations/apps/api/app`:

```text
predictive_visualizations/apps/api/app/
├── main.py                 # Core app initialization & router composition
├── models/                 # Pydantic Schemas (The absolute source of truth)
│   ├── __init__.py
│   ├── user.py             # User validation models
│   └── dataset.py          # Arrow metadata & dataset file pointers
└── routes/                 # Micro-routers (Radical Context Isolation)
    ├── __init__.py
    ├── users.py            # getUser, updateUser
    └── datasets.py         # getDataset, updateDataset
