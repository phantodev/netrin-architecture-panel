import type { IsometricIconId } from '#/features/icons/types'

import {
  getConnectionScreenPoint,
  pickConnectionDirections,
  type ConnectionDirection,
} from '#/features/diagrams/engine/isometric/geometry'
import { gridToScreen, type GridPosition, type ScreenPosition } from '#/features/diagrams/engine/isometric/projection'

export type RoutedConnection = {
  path: string
  screenPoints: ScreenPosition[]
  length: number
  fromDirection: ConnectionDirection
  toDirection: ConnectionDirection
}

export type ManhattanAxis = 'x-first' | 'y-first'

/** Caminho em grade eixo a eixo (cada passo = um tile isométrico). */
export function manhattanGridPath(
  from: GridPosition,
  to: GridPosition,
  axis: ManhattanAxis = 'x-first',
): GridPosition[] {
  if (from.x === to.x && from.y === to.y) return [{ ...from }]

  const points: GridPosition[] = [{ ...from }]
  let current = { ...from }

  const moveX = () => {
    while (current.x !== to.x) {
      current = { ...current, x: current.x + (to.x > current.x ? 1 : -1) }
      points.push({ ...current })
    }
  }

  const moveY = () => {
    while (current.y !== to.y) {
      current = { ...current, y: current.y + (to.y > current.y ? 1 : -1) }
      points.push({ ...current })
    }
  }

  if (axis === 'y-first') {
    moveY()
    moveX()
  } else {
    moveX()
    moveY()
  }

  return points
}

export type ConnectionPathHint = ManhattanAxis | 'default'

function pathLength(points: ScreenPosition[]): number {
  let total = 0
  for (let index = 1; index < points.length; index += 1) {
    const prev = points[index - 1]
    const current = points[index]
    if (!prev || !current) continue
    total += Math.hypot(current.x - prev.x, current.y - prev.y)
  }
  return total
}

function compactScreenPoints(points: ScreenPosition[]): ScreenPosition[] {
  return points.filter((point, index) => {
    if (index === 0) return true
    const prev = points[index - 1]
    if (!prev) return true
    return Math.hypot(point.x - prev.x, point.y - prev.y) > 0.5
  })
}

function pickDirectedConnectionPoints(
  fromGrid: GridPosition,
  toGrid: GridPosition,
  pathHint: ConnectionPathHint,
): { from: ConnectionDirection; to: ConnectionDirection } {
  if (pathHint === 'y-first') {
    return {
      from: toGrid.y < fromGrid.y ? 'north' : 'south',
      to: toGrid.y < fromGrid.y ? 'south' : 'north',
    }
  }

  if (pathHint === 'x-first') {
    return {
      from: toGrid.x >= fromGrid.x ? 'east' : 'west',
      to: toGrid.x >= fromGrid.x ? 'west' : 'east',
    }
  }

  return pickConnectionDirections(fromGrid, toGrid)
}

export function routeConnection(
  fromGrid: GridPosition,
  toGrid: GridPosition,
  fromIconId: IsometricIconId,
  toIconId: IsometricIconId,
  pathHint: ConnectionPathHint = 'default',
): RoutedConnection {
  const axis: ManhattanAxis =
    pathHint === 'default' ? 'x-first' : (pathHint as ManhattanAxis)
  const directions = pickDirectedConnectionPoints(fromGrid, toGrid, pathHint)
  const start = getConnectionScreenPoint(fromGrid, fromIconId, directions.from)
  const end = getConnectionScreenPoint(toGrid, toIconId, directions.to)

  const gridPath = manhattanGridPath(fromGrid, toGrid, axis)
  const fromAnchor = gridToScreen(fromGrid)
  const toAnchor = gridToScreen(toGrid)

  const screenPoints = compactScreenPoints([
    start,
    fromAnchor,
    ...gridPath.slice(1, -1).map((point) => gridToScreen(point)),
    toAnchor,
    end,
  ])

  const path = screenPoints
    .map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x.toFixed(2)} ${point.y.toFixed(2)}`)
    .join(' ')

  return {
    path,
    screenPoints,
    length: pathLength(screenPoints),
    fromDirection: directions.from,
    toDirection: directions.to,
  }
}