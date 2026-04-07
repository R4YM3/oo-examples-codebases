# oo examples codebases

Persona-focused mono-repo for showcasing `oo` workflows.

## Codebases

- `oo-frontend-nextjs`: frontend-first setup (web + node api + redis + worker + watchers)
- `oo-backend-python`: backend-first setup (next-style web + fastapi + redis + worker + watchers)
- `oo-backend-dotnet`: backend-first setup (next-style web + asp.net api + worker + watchers)
- `oo-doctor-lab`: reproducible healthy/broken fixtures for `oo doctor`

## Quick Start

Run this inside each codebase (not from repository root):

```bash
oo add
oo install
oo doctor
oo start
```

Use `oo profile` to define startup preferences globally, or `oo <workflow> profile edit` for workflow-specific behavior.

## Validation Matrix

For each codebase validate:

1. `oo add`
2. `oo install`
3. `oo doctor`
4. `oo start`
5. `oo status`
6. `oo profile show`

Every codebase ships with `workflow.yaml` and `override.yaml` to showcase pane/watcher/log-oriented startup patterns.
