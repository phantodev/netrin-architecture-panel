# Netrin diagram import (v1)

Use these JSON files with **Create diagram → Context diagram → Importar diagrama**.

## Examples

- [`pipeline-ia-context.diagram.json`](./pipeline-ia-context.diagram.json) — context diagram inspired by Pipeline IA / process analysis.
- [`gepeteco-context.diagram.json`](./gepeteco-context.diagram.json) — **Gepeteco / Safe GPT**: SafePartner → API .NET → API Python → OpenAI, logs no Langfuse, resposta ao front.
- [`gepeteco-app.diagram.json`](./gepeteco-app.diagram.json) — mesmo fluxo em **C4 Container** (`kind: "app"`), para importar em *Container diagram*.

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

## Modo Direção

Na aba **Direção** do diagrama importado, o fluxo segue a **ordem do array `relationships`** no JSON (passo 1, 2, 3…). No Gepeteco, mantenha: ida ao OpenAI → volta → **depois** Langfuse → retorno ao front.