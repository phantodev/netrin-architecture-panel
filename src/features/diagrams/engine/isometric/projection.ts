export type GridPosition = {
  x: number
  y: number
}

export type ScreenPosition = {
  x: number
  y: number
}

export const TILE_WIDTH = 64
export const TILE_HEIGHT = 32
export const ISOMETRIC_ICON_RENDER_SIZE = 128

export const ISOMETRIC_WORLD_ORIGIN = { x: 480, y: 120 } as const

export function gridToScreen(position: GridPosition): ScreenPosition {
  return {
    x: (position.x - position.y) * (TILE_WIDTH / 2) + ISOMETRIC_WORLD_ORIGIN.x,
    y: (position.x + position.y) * (TILE_HEIGHT / 2) + ISOMETRIC_WORLD_ORIGIN.y,
  }
}

export function screenToGrid(position: ScreenPosition): GridPosition {
  const localX = position.x - ISOMETRIC_WORLD_ORIGIN.x
  const localY = position.y - ISOMETRIC_WORLD_ORIGIN.y
  return {
    x: localX / TILE_WIDTH + localY / TILE_HEIGHT,
    y: localY / TILE_HEIGHT - localX / TILE_WIDTH,
  }
}

export function snapGridPosition(position: GridPosition): GridPosition {
  return {
    x: Math.round(position.x),
    y: Math.round(position.y),
  }
}

export function pixelLayoutToGrid(point: { x: number; y: number }): GridPosition {
  return snapGridPosition({
    x: point.x / 48 + point.y / 36,
    y: point.y / 36 - point.x / 96,
  })
}

/** Inverso de {@link pixelLayoutToGrid} — alinha nós na mesma faixa isométrica (mesmo grid Y). */
export function pixelLayoutFromDiagramGrid(gridX: number, gridY: number): { x: number; y: number } {
  const x = (gridX - gridY) * 32
  const y = 12 * gridX + 24 * gridY
  return { x: Math.round(x), y: Math.round(y) }
}