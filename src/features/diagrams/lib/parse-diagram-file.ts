import type {
  DiagramKind,
  NetrinDiagramElement,
  NetrinDiagramFile,
  NetrinDiagramLayout,
} from '#/features/diagrams/schema/netrin-diagram.types'

export class DiagramImportError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'DiagramImportError'
  }
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function defaultLayout(elements: NetrinDiagramElement[]): NetrinDiagramLayout {
  const gapY = 152
  const gapX = 272
  const layout: NetrinDiagramLayout = {}

  elements.forEach((element, index) => {
    const column = index % 4
    const row = Math.floor(index / 4)
    layout[element.id] = {
      x: 64 + column * gapX,
      y: 96 + row * gapY,
    }
  })

  return layout
}

function slugifyId(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 48)
}

export function parseNetrinDiagramFile(
  raw: string,
  expectedKind?: DiagramKind,
): NetrinDiagramFile {
  let parsed: unknown

  try {
    parsed = JSON.parse(raw) as unknown
  } catch {
    throw new DiagramImportError('Arquivo JSON inválido.')
  }

  if (!isObject(parsed)) {
    throw new DiagramImportError('O arquivo precisa ser um objeto JSON.')
  }

  if (parsed.version !== 1) {
    throw new DiagramImportError('Versão não suportada. Use version: 1.')
  }

  const kind = parsed.kind
  if (kind !== 'context' && kind !== 'app' && kind !== 'component') {
    throw new DiagramImportError('Campo kind deve ser context, app ou component.')
  }

  if (expectedKind && kind !== expectedKind) {
    throw new DiagramImportError(
      `Este arquivo é do tipo "${kind}", mas você selecionou "${expectedKind}".`,
    )
  }

  if (!isObject(parsed.meta) || typeof parsed.meta.name !== 'string') {
    throw new DiagramImportError('meta.name é obrigatório.')
  }

  if (!Array.isArray(parsed.elements) || parsed.elements.length === 0) {
    throw new DiagramImportError('elements deve conter ao menos um item.')
  }

  if (!Array.isArray(parsed.relationships)) {
    throw new DiagramImportError('relationships deve ser um array.')
  }

  const elements = parsed.elements as NetrinDiagramElement[]
  const elementIds = new Set(elements.map((element) => element.id))

  for (const relationship of parsed.relationships as {
    from: string
    to: string
    label: string
  }[]) {
    if (!elementIds.has(relationship.from) || !elementIds.has(relationship.to)) {
      throw new DiagramImportError(
        `Relação inválida: ${relationship.from} -> ${relationship.to}`,
      )
    }
  }

  const layout =
    isObject(parsed.layout) && Object.keys(parsed.layout).length > 0
      ? (parsed.layout as NetrinDiagramLayout)
      : defaultLayout(elements)

  return {
    version: 1,
    kind,
    meta: parsed.meta as NetrinDiagramFile['meta'],
    boundaries: Array.isArray(parsed.boundaries)
      ? (parsed.boundaries as NetrinDiagramFile['boundaries'])
      : undefined,
    elements,
    relationships: parsed.relationships as NetrinDiagramFile['relationships'],
    layout,
  }
}

export function createDiagramId(model: NetrinDiagramFile) {
  const base = model.meta.id ? slugifyId(model.meta.id) : slugifyId(model.meta.name)
  const suffix = Date.now().toString(36).slice(-4)
  return `dgm-${base || 'diagram'}-${suffix}`
}

export function kindToLabel(kind: NetrinDiagramFile['kind']) {
  if (kind === 'context') return 'C4 Context'
  if (kind === 'app') return 'C4 Container'
  return 'C4 Component'
}