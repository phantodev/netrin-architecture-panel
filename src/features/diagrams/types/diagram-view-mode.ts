export type DiagramViewMode = 'basic' | 'direction' | 'isometric'

export const DIAGRAM_VIEW_MODES = [
  'basic',
  'direction',
  'isometric',
] as const satisfies readonly DiagramViewMode[]

export const DIAGRAM_VIEW_LABELS: Record<DiagramViewMode, string> = {
  basic: 'Básico',
  direction: 'Direção',
  isometric: 'Isométrico',
}