# Netrin diagram import (v1)

Use these JSON files with **Create diagram → Context diagram → Importar diagrama**.

## Example

- [`pipeline-ia-context.diagram.json`](./pipeline-ia-context.diagram.json) — context diagram inspired by Pipeline IA / process analysis.

## Minimal shape

```json
{
  "version": 1,
  "kind": "context",
  "meta": { "name": "My system", "domain": "Nucleus" },
  "elements": [
    { "id": "api", "name": "API", "category": "app", "technology": "NestJS" }
  ],
  "relationships": [
    { "from": "api", "to": "api", "label": "example" }
  ]
}
```

`category`: `app` | `store` | `external` | `person` | `system`

Optional: `boundaries[]`, `layout` (node id → `{ "x", "y" }` for initial / persisted positions).

In the UI you can only **drag cards** to adjust layout. To change the model, re-import the JSON file.