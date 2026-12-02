export const ICON_VIEWBOX_SIZE = 128 as const

export type IconCategory =
  | 'infrastructure'
  | 'database'
  | 'networking'
  | 'artificial-intelligence'
  | 'application'

export const ICON_CATEGORIES: readonly IconCategory[] = [
  'infrastructure',
  'database',
  'networking',
  'artificial-intelligence',
  'application',
] as const

export const ICON_CATEGORY_LABELS: Record<IconCategory, string> = {
  infrastructure: 'Infrastructure',
  database: 'Database',
  networking: 'Networking',
  'artificial-intelligence': 'Artificial Intelligence',
  application: 'Application',
}

export type IconStatus = 'idle' | 'running' | 'success' | 'warning' | 'error'

export const ICON_STATUSES: readonly IconStatus[] = [
  'idle',
  'running',
  'success',
  'warning',
  'error',
] as const

export type NormalizedPoint = {
  readonly x: number
  readonly y: number
}

export type IconConnectionPoints = {
  readonly north: NormalizedPoint
  readonly east: NormalizedPoint
  readonly south: NormalizedPoint
  readonly west: NormalizedPoint
}

export type IconDimensions = {
  readonly width: number
  readonly height: number
}

/** Shared isometric platform — same for every icon in the library */
export const STANDARD_PLATFORM_CONNECTIONS: IconConnectionPoints = {
  north: { x: 0.5, y: 94 / ICON_VIEWBOX_SIZE },
  east: { x: 84 / ICON_VIEWBOX_SIZE, y: 104 / ICON_VIEWBOX_SIZE },
  south: { x: 0.5, y: 114 / ICON_VIEWBOX_SIZE },
  west: { x: 44 / ICON_VIEWBOX_SIZE, y: 104 / ICON_VIEWBOX_SIZE },
}

export const STANDARD_ANCHOR_POINT: NormalizedPoint = {
  x: 0.5,
  y: 94 / ICON_VIEWBOX_SIZE,
}

export const STANDARD_ICON_DIMENSIONS: IconDimensions = {
  width: ICON_VIEWBOX_SIZE,
  height: ICON_VIEWBOX_SIZE,
}

export type IsometricIconId =
  | 'server'
  | 'container'
  | 'cloud'
  | 'storage'
  | 'database'
  | 'redis'
  | 'vector-database'
  | 'api-gateway'
  | 'load-balancer'
  | 'firewall'
  | 'queue'
  | 'ai-agent'
  | 'llm'
  | 'mcp-server'
  | 'frontend'
  | 'user'

export type IsometricIconDefinition = {
  readonly id: IsometricIconId
  readonly name: string
  readonly description: string
  readonly category: IconCategory
  readonly src: string
  readonly color: string
  readonly keywords: readonly string[]
  readonly dimensions: IconDimensions
  readonly anchorPoint: NormalizedPoint
  readonly connectionPoints: IconConnectionPoints
}