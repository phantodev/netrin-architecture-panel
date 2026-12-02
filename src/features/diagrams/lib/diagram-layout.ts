import type {
  NetrinDiagramElement,
  NetrinDiagramFile,
  NetrinDiagramLayout,
} from '#/features/diagrams/schema/netrin-diagram.types'

import { refineCardLayout } from '#/features/diagrams/lib/diagram-integration-layout'

export const DIAGRAM_CARD_WIDTH = 208
/** Altura usada no layout — deve bater com o card no canvas (título + 2 linhas + tech). */
export const DIAGRAM_CARD_HEIGHT = 124
export const GAP_Y = 52
export const COLUMN_GAP = 88

const LEFT_X = 56
const BRIDGE_X = 56 + DIAGRAM_CARD_WIDTH + COLUMN_GAP
const CENTER_X = BRIDGE_X + DIAGRAM_CARD_WIDTH + COLUMN_GAP
const RIGHT_X = CENTER_X + DIAGRAM_CARD_WIDTH + COLUMN_GAP + 40

function gridFallback(elements: NetrinDiagramElement[]): NetrinDiagramLayout {
  const layout: NetrinDiagramLayout = {}
  const columns = Math.min(4, Math.max(2, Math.ceil(Math.sqrt(elements.length))))

  elements.forEach((element, index) => {
    const column = index % columns
    const row = Math.floor(index / columns)
    layout[element.id] = {
      x: 96 + column * (DIAGRAM_CARD_WIDTH + 120),
      y: 120 + row * (DIAGRAM_CARD_HEIGHT + GAP_Y),
    }
  })

  return layout
}

function layeredLayout(model: NetrinDiagramFile): NetrinDiagramLayout {
  const incoming = new Map<string, number>()
  const outgoing = new Map<string, string[]>()

  for (const element of model.elements) {
    incoming.set(element.id, 0)
    outgoing.set(element.id, [])
  }

  for (const relationship of model.relationships) {
    if (!incoming.has(relationship.to) || !outgoing.has(relationship.from)) continue
    incoming.set(relationship.to, (incoming.get(relationship.to) ?? 0) + 1)
    outgoing.get(relationship.from)?.push(relationship.to)
  }

  const starts = model.elements
    .map((element) => element.id)
    .filter((id) => (incoming.get(id) ?? 0) === 0)

  if (starts.length === 0 && model.elements[0]) {
    starts.push(model.elements[0].id)
  }

  const layers = new Map<string, number>()
  const visited = new Set<string>()

  for (const startId of starts) {
    const stack: Array<{ id: string; layer: number }> = [{ id: startId, layer: 0 }]

    while (stack.length > 0) {
      const current = stack.pop()
      if (!current || visited.has(current.id)) continue
      visited.add(current.id)
      layers.set(current.id, Math.max(layers.get(current.id) ?? 0, current.layer))

      for (const nextId of outgoing.get(current.id) ?? []) {
        stack.push({ id: nextId, layer: current.layer + 1 })
      }
    }
  }

  for (const element of model.elements) {
    if (!layers.has(element.id)) layers.set(element.id, 0)
  }

  const byLayer = new Map<number, string[]>()
  for (const [id, layer] of layers) {
    const bucket = byLayer.get(layer) ?? []
    bucket.push(id)
    byLayer.set(layer, bucket)
  }

  const layout: NetrinDiagramLayout = {}

  for (const layer of [...byLayer.keys()].sort((a, b) => a - b)) {
    const ids = byLayer.get(layer) ?? []
    ids.forEach((id, rowIndex) => {
      layout[id] = {
        x: 96 + layer * (DIAGRAM_CARD_WIDTH + 168),
        y: 120 + rowIndex * (DIAGRAM_CARD_HEIGHT + GAP_Y),
      }
    })
  }

  return layout
}

function isInsideBoundary(
  element: NetrinDiagramElement,
  insideIds: Set<string>,
) {
  return insideIds.has(element.id) || Boolean(element.boundaryId)
}

function organizeContextDiagram(model: NetrinDiagramFile): NetrinDiagramLayout {
  const boundary = model.boundaries?.[0]
  const insideIds = new Set(boundary?.elementIds ?? [])
  const layout: NetrinDiagramLayout = {}
  const insideStartY = 96

  const insideOrdered =
    boundary?.elementIds
      .map((id) => model.elements.find((element) => element.id === id))
      .filter((element): element is NetrinDiagramElement => Boolean(element)) ??
    model.elements.filter((element) => isInsideBoundary(element, insideIds))

  const outside = model.elements.filter(
    (element) => !isInsideBoundary(element, insideIds),
  )

  const rightExternals = outside.filter(
    (element) =>
      element.category === 'external' &&
      !element.name.toLowerCase().includes('langfuse') &&
      (element.technology?.toLowerCase().includes('openai') ||
        element.name.toLowerCase().includes('batch') ||
        (element.technology?.toLowerCase().includes('saas') &&
          !element.name.toLowerCase().includes('langfuse'))),
  )

  const leftStack = outside.filter((element) => !rightExternals.includes(element))
  const bridges = leftStack.filter(
    (element) =>
      element.category === 'external' ||
      element.name.toLowerCase().includes('cliente'),
  )
  const leftColumn = leftStack.filter((element) => !bridges.includes(element))

  leftColumn.forEach((element, index) => {
    layout[element.id] = {
      x: LEFT_X,
      y: insideStartY + index * (DIAGRAM_CARD_HEIGHT + GAP_Y),
    }
  })

  const insideHeight =
    insideOrdered.length * DIAGRAM_CARD_HEIGHT +
    Math.max(0, insideOrdered.length - 1) * GAP_Y
  const bridgeY =
    insideStartY + Math.max(0, (insideHeight - DIAGRAM_CARD_HEIGHT) / 2)

  bridges.forEach((element, index) => {
    layout[element.id] = {
      x: BRIDGE_X,
      y: bridgeY + index * (DIAGRAM_CARD_HEIGHT + GAP_Y),
    }
  })

  insideOrdered.forEach((element, index) => {
    layout[element.id] = {
      x: CENTER_X,
      y: insideStartY + index * (DIAGRAM_CARD_HEIGHT + GAP_Y),
    }
  })

  const rightColumnY =
    insideStartY +
    Math.max(
      0,
      (insideHeight -
        rightExternals.length * DIAGRAM_CARD_HEIGHT -
        Math.max(0, rightExternals.length - 1) * GAP_Y) /
        2,
    )

  rightExternals.forEach((element, index) => {
    layout[element.id] = {
      x: RIGHT_X,
      y: rightColumnY + index * (DIAGRAM_CARD_HEIGHT + GAP_Y),
    }
  })

  return refineCardLayout(model, layout)
}

function organizeMultiBoundaryDiagram(model: NetrinDiagramFile): NetrinDiagramLayout {
  const layout: NetrinDiagramLayout = {}
  const pipelineY = 300
  const step = DIAGRAM_CARD_WIDTH + COLUMN_GAP
  let x = LEFT_X

  const unbound = model.elements.filter(
    (element) => !element.boundaryId && element.category !== 'external',
  )
  const persons = unbound.filter((element) => element.category === 'person')

  for (const person of persons) {
    layout[person.id] = { x, y: pipelineY }
    x += step
  }

  for (const boundary of model.boundaries ?? []) {
    const members = boundary.elementIds
      .map((id) => model.elements.find((element) => element.id === id))
      .filter((element): element is NetrinDiagramElement => Boolean(element))

    members.forEach((element, index) => {
      layout[element.id] = {
        x: x + index * step,
        y: pipelineY,
      }
    })

    if (members.length > 0) {
      x += members.length * step + COLUMN_GAP * 0.35
    }
  }

  return refineCardLayout(model, layout)
}

export function reorganizeDiagramLayout(model: NetrinDiagramFile): NetrinDiagramLayout {
  const hasBoundaries = (model.boundaries?.length ?? 0) > 0

  if (hasBoundaries && (model.boundaries?.length ?? 0) > 1) {
    return organizeMultiBoundaryDiagram(model)
  }

  if (model.kind === 'context') {
    return organizeContextDiagram(model)
  }

  if (model.kind === 'app' && hasBoundaries) {
    return organizeMultiBoundaryDiagram(model)
  }

  if (model.relationships.length > 0) {
    return refineCardLayout(model, layeredLayout(model))
  }

  return refineCardLayout(model, gridFallback(model.elements))
}

export function ensureOrganizedLayout(model: NetrinDiagramFile): NetrinDiagramLayout {
  const fromFile = { ...(model.layout ?? {}) }
  const complete = model.elements.every((element) => {
    const point = fromFile[element.id]
    return point && Number.isFinite(point.x) && Number.isFinite(point.y)
  })

  if (complete) return refineCardLayout(model, fromFile)

  if (model.kind === 'context') {
    return reorganizeDiagramLayout(model)
  }

  return reorganizeDiagramLayout(model)
}