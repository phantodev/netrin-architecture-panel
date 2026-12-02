import { ensureOrganizedLayout } from '#/features/diagrams/lib/diagram-layout'
import {
  createDiagramId,
  kindToLabel,
} from '#/features/diagrams/lib/parse-diagram-file'
import type {
  NetrinDiagramFile,
  NetrinDiagramLayout,
  StoredDiagram,
} from '#/features/diagrams/schema/netrin-diagram.types'

const STORAGE_KEY = 'netrin-architecture-panel:diagrams'

function readStore(): Record<string, StoredDiagram> {
  if (typeof window === 'undefined') return {}

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    return JSON.parse(raw) as Record<string, StoredDiagram>
  } catch {
    return {}
  }
}

function writeStore(store: Record<string, StoredDiagram>) {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store))
}

export function listStoredDiagrams() {
  const store = readStore()
  return Object.values(store)
    .map((entry) => entry.index)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
}

export function getStoredDiagram(diagramId: string) {
  return readStore()[diagramId] ?? null
}

export function saveImportedDiagram(model: NetrinDiagramFile) {
  const id = createDiagramId(model)
  const now = new Date().toISOString().slice(0, 10)
  const layout = ensureOrganizedLayout(model)
  const modelWithLayout: NetrinDiagramFile = {
    ...model,
    layout,
  }

  const entry: StoredDiagram = {
    index: {
      id,
      name: model.meta.name,
      description: model.meta.description ?? 'Imported architecture diagram',
      type: kindToLabel(model.kind),
      domain: model.meta.domain ?? 'Nucleus',
      status: 'Published',
      updatedAt: now,
      owner: model.meta.owner ?? 'Architecture',
      kind: model.kind,
    },
    model: modelWithLayout,
    layout,
  }

  const store = readStore()
  store[id] = entry
  writeStore(store)

  return entry
}

export function updateDiagramLayout(diagramId: string, layout: NetrinDiagramLayout) {
  const store = readStore()
  const entry = store[diagramId]
  if (!entry) return

  entry.layout = layout
  entry.model.layout = layout
  writeStore(store)
}