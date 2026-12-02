# netrin-architecture-panel

Painel de arquitetura da Netrin (estilo IcePanel) construído com **TanStack Start** e **HeroUI v3**.

Layout em dark mode com paleta roxa alinhada ao Nucleus / SafePartner. Rotas mock:

- `/` — Overview (shell IcePanel)
- `/diagrams` — listagem de diagramas (Table, filtros, paginação — HeroUI)
- `/diagrams/:diagramId` — visualização (grid + cards arrastáveis, somente layout)

## Importar diagrama (v1)

1. Baixe o exemplo: `public/examples/pipeline-ia-context.diagram.json` (URL dev: `/examples/pipeline-ia-context.diagram.json`).
2. **Create diagram → Context diagram →** escolha o JSON → **Importar diagrama**.
3. Você será redirecionado para `/diagrams/dgm-...` com o canvas.

O modelo é salvo em `localStorage` no navegador. Para atualizar o conteúdo, reimporte o arquivo. Só é possível arrastar cards para ajustar posição.

## Desenvolvimento

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Estrutura

- `src/components/layout/` — shell (top bar, sidebar, app shell)
- `src/components/overview/` — hero e seção "Pinned" da Overview
- `src/routes/` — rotas file-based (TanStack Router)

## Build

```bash
npm run build
```