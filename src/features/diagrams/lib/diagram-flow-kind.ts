import type {
  NetrinDiagramElement,
  NetrinDiagramRelationship,
} from '#/features/diagrams/schema/netrin-diagram.types'
import type { PacketType } from '#/features/diagrams/engine/isometric/visual-tokens'

import {
  isLlmProvider,
  isObservabilityTarget,
} from '#/features/diagrams/lib/diagram-integration-layout'

export function resolveFlowStepKind(
  relationship: NetrinDiagramRelationship,
  elements: NetrinDiagramElement[],
): PacketType {
  const label = relationship.label.toLowerCase()
  const to = elements.find((element) => element.id === relationship.to)
  const from = elements.find((element) => element.id === relationship.from)

  if (
    label.includes('erro') ||
    label.includes('error') ||
    label.includes('falha') ||
    label.includes('alerta')
  ) {
    return 'warning'
  }

  if (to && isObservabilityTarget(to)) return 'response'
  if (from && isLlmProvider(from)) return 'response'
  if (to && isLlmProvider(to)) return 'request'

  if (
    label.includes('resposta') ||
    label.includes('response') ||
    label.includes('retorna') ||
    label.includes('resultado') ||
    label.includes('json')
  ) {
    return 'response'
  }

  if (from?.category === 'person') return 'request'

  return 'request'
}