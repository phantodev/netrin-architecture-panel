import type {
  NetrinDiagramElement,
  NetrinDiagramFile,
  NetrinDiagramLayout,
} from '#/features/diagrams/schema/netrin-diagram.types'

import { pixelLayoutFromDiagramGrid } from '#/features/diagrams/engine/isometric/projection'

const LEFT_X = 56
const CARD_W = 208
const CARD_H = 124
const GAP_Y = 52
const COLUMN_GAP = 88

export function isObservabilityTarget(element: NetrinDiagramElement): boolean {
  const hay = `${element.id} ${element.name} ${element.description ?? ''} ${element.technology ?? ''}`.toLowerCase()
  return (
    hay.includes('langfuse') ||
    hay.includes('observability') ||
    hay.includes('tracing') ||
    hay.includes('telemetria')
  )
}

export function isLlmProvider(element: NetrinDiagramElement): boolean {
  const hay = `${element.id} ${element.name} ${element.technology ?? ''}`.toLowerCase()
  return hay.includes('openai') || hay.includes('anthropic') || hay.includes('llm')
}

export function findLlmEngineId(model: NetrinDiagramFile): string | undefined {
  for (const relationship of model.relationships) {
    const target = model.elements.find((element) => element.id === relationship.to)
    if (target && isLlmProvider(target)) return relationship.from
  }
  return undefined
}

function walkUpstreamFrom(
  model: NetrinDiagramFile,
  layout: NetrinDiagramLayout,
  anchorId: string,
  anchorX: number,
  rowY: number,
  step: number,
) {
  let x = anchorX - step
  let currentId = model.relationships.find((relationship) => relationship.to === anchorId)?.from

  while (currentId) {
    layout[currentId] = { x, y: rowY }
    const incoming = model.relationships.find((relationship) => relationship.to === currentId)
    currentId = incoming?.from
    x -= step
  }
}

/** Layout de cards (modo Básico): pipeline horizontal, Langfuse acima do Engine. */
export function refineCardLayout(
  model: NetrinDiagramFile,
  layout: NetrinDiagramLayout,
): NetrinDiagramLayout {
  const next: NetrinDiagramLayout = { ...layout }
  const engineId = findLlmEngineId(model)
  const step = CARD_W + COLUMN_GAP
  const pipelineY = 300

  if (engineId) {
    const gatewayLink = model.relationships.find((relationship) => relationship.to === engineId)
    const llmLink = model.relationships.find((relationship) => {
      const target = model.elements.find((element) => element.id === relationship.to)
      return relationship.from === engineId && target && isLlmProvider(target)
    })

    const engineX = LEFT_X + step * 3
    next[engineId] = { x: engineX, y: pipelineY }

    if (gatewayLink) {
      const gatewayX = engineX - step
      next[gatewayLink.from] = { x: gatewayX, y: pipelineY }
      walkUpstreamFrom(model, next, gatewayLink.from, gatewayX, pipelineY, step)
    }

    if (llmLink) {
      next[llmLink.to] = { x: engineX + step + 24, y: pipelineY }
    }

    for (const target of model.elements.filter(isObservabilityTarget)) {
      const link = model.relationships.find((relationship) => relationship.to === target.id)
      if (!link || link.from !== engineId) continue
      const enginePoint = next[engineId]
      if (!enginePoint) continue
      next[target.id] = {
        x: enginePoint.x,
        y: enginePoint.y - (CARD_H + GAP_Y + 28),
      }
    }

    return next
  }

  for (const target of model.elements.filter(isObservabilityTarget)) {
    const link = model.relationships.find((relationship) => relationship.to === target.id)
    const anchor = link ? next[link.from] : undefined
    if (!anchor) continue

    next[target.id] = {
      x: anchor.x,
      y: anchor.y - (CARD_H + GAP_Y + 28),
    }
  }

  for (const provider of model.elements.filter(isLlmProvider)) {
    const link = model.relationships.find((relationship) => relationship.to === provider.id)
    const anchor = link ? next[link.from] : undefined
    if (!anchor) continue

    next[provider.id] = {
      x: anchor.x + CARD_W + COLUMN_GAP + 48,
      y: anchor.y,
    }
  }

  return next
}

function alignLlmIsometricPipeline(model: NetrinDiagramFile, layout: NetrinDiagramLayout): NetrinDiagramLayout {
  const engineId = findLlmEngineId(model)
  if (!engineId) return layout

  const next: NetrinDiagramLayout = { ...layout }
  const llmLink = model.relationships.find((relationship) => {
    const target = model.elements.find((element) => element.id === relationship.to)
    return relationship.from === engineId && target && isLlmProvider(target)
  })
  const gatewayLink = model.relationships.find((relationship) => relationship.to === engineId)

  const pipelineRowY = 4
  const engineGridX = 20
  const gatewayGridX = 12
  const openAiGridX = 30

  next[engineId] = pixelLayoutFromDiagramGrid(engineGridX, pipelineRowY)

  if (gatewayLink) {
    next[gatewayLink.from] = pixelLayoutFromDiagramGrid(gatewayGridX, pipelineRowY)
  }

  if (llmLink) {
    next[llmLink.to] = pixelLayoutFromDiagramGrid(openAiGridX, pipelineRowY)
  }

  const frontLink = gatewayLink
    ? model.relationships.find((relationship) => relationship.to === gatewayLink.from)
    : undefined

  if (frontLink) {
    next[frontLink.from] = pixelLayoutFromDiagramGrid(6, pipelineRowY)
    const personLink = model.relationships.find((relationship) => relationship.to === frontLink.from)
    if (personLink) {
      next[personLink.from] = pixelLayoutFromDiagramGrid(2, pipelineRowY)
    }
  }

  for (const target of model.elements.filter(isObservabilityTarget)) {
    const link = model.relationships.find((relationship) => relationship.to === target.id)
    if (!link || link.from !== engineId) continue
    next[target.id] = pixelLayoutFromDiagramGrid(engineGridX, pipelineRowY - 5)
  }

  return next
}

/** Ajuste só para o canvas isométrico (não persistir sobre o layout de cards). */
export function refineIsometricLayout(
  model: NetrinDiagramFile,
  cardLayout: NetrinDiagramLayout,
): NetrinDiagramLayout {
  const base = refineCardLayout(model, { ...cardLayout })
  if (findLlmEngineId(model)) {
    return alignLlmIsometricPipeline(model, base)
  }
  return base
}