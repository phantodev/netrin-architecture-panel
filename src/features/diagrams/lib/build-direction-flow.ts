import type {
  NetrinDiagramElement,
  NetrinDiagramFile,
  NetrinDiagramRelationship,
} from '#/features/diagrams/schema/netrin-diagram.types'
import type { PacketType } from '#/features/diagrams/engine/isometric/visual-tokens'

import { resolveFlowStepKind } from '#/features/diagrams/lib/diagram-flow-kind'

export type DirectionFlowStep = {
  order: number
  relationship: NetrinDiagramRelationship
  kind: PacketType
}

/** Ordem = sequência no JSON (ex.: gepeteco-app.diagram.json). */
export function buildDirectionFlow(model: NetrinDiagramFile): DirectionFlowStep[] {
  return model.relationships.map((relationship, index) => ({
    order: index + 1,
    relationship,
    kind: resolveFlowStepKind(relationship, model.elements),
  }))
}

export function orderParticipantsForDirection(model: NetrinDiagramFile): NetrinDiagramElement[] {
  const seen = new Set<string>()
  const ordered: NetrinDiagramElement[] = []

  for (const relationship of model.relationships) {
    for (const id of [relationship.from, relationship.to]) {
      if (seen.has(id)) continue
      const element = model.elements.find((item) => item.id === id)
      if (!element) continue
      seen.add(id)
      ordered.push(element)
    }
  }

  for (const element of model.elements) {
    if (!seen.has(element.id)) ordered.push(element)
  }

  return ordered
}