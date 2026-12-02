import type {
  NetrinDiagramFile,
  NetrinDiagramLayout,
} from '#/features/diagrams/schema/netrin-diagram.types'

import { pixelLayoutToGrid, type GridPosition } from '#/features/diagrams/engine/isometric/projection'

export type IsometricGridLayout = Record<string, GridPosition>

/**
 * Converte o mesmo layout em pixels usado no modo Básico para coordenadas de grade.
 * Deve receber `diagram.layout` persistido no localStorage (não recalcular outra topologia).
 */
export function buildIsometricGridLayout(
  model: NetrinDiagramFile,
  pixelLayout: NetrinDiagramLayout,
): IsometricGridLayout {
  const layout: IsometricGridLayout = {}

  for (const element of model.elements) {
    const point = pixelLayout[element.id] ?? { x: 96, y: 96 }
    layout[element.id] = pixelLayoutToGrid(point)
  }

  return layout
}