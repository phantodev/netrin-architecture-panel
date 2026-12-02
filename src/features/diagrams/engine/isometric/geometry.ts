import { getIsometricIcon } from '#/features/icons/icon-registry'
import { STANDARD_ANCHOR_POINT, type IsometricIconId } from '#/features/icons/types'

import {
  gridToScreen,
  ISOMETRIC_ICON_RENDER_SIZE,
  type GridPosition,
  type ScreenPosition,
} from '#/features/diagrams/engine/isometric/projection'

export type ConnectionDirection = 'north' | 'east' | 'south' | 'west'

export function getIconTopLeft(anchorScreen: ScreenPosition, iconSize = ISOMETRIC_ICON_RENDER_SIZE): ScreenPosition {
  return {
    x: anchorScreen.x - iconSize / 2,
    y: anchorScreen.y - STANDARD_ANCHOR_POINT.y * iconSize,
  }
}

export function getAnchorScreen(grid: GridPosition): ScreenPosition {
  return gridToScreen(grid)
}

export function getConnectionScreenPoint(
  grid: GridPosition,
  iconId: IsometricIconId,
  direction: ConnectionDirection,
  iconSize = ISOMETRIC_ICON_RENDER_SIZE,
): ScreenPosition {
  const icon = getIsometricIcon(iconId)
  const topLeft = getIconTopLeft(getAnchorScreen(grid), iconSize)
  const point = icon.connectionPoints[direction]
  return {
    x: topLeft.x + point.x * iconSize,
    y: topLeft.y + point.y * iconSize,
  }
}

export function pickConnectionDirections(
  from: GridPosition,
  to: GridPosition,
): { from: ConnectionDirection; to: ConnectionDirection } {
  const dx = to.x - from.x
  const dy = to.y - from.y

  if (Math.abs(dx) >= Math.abs(dy)) {
    return {
      from: dx >= 0 ? 'east' : 'west',
      to: dx >= 0 ? 'west' : 'east',
    }
  }

  return {
    from: dy >= 0 ? 'south' : 'north',
    to: dy >= 0 ? 'north' : 'south',
  }
}