export type DiagramKind = 'context' | 'app' | 'component'

export type DiagramElementCategory =
  | 'app'
  | 'store'
  | 'external'
  | 'person'
  | 'system'

export type NetrinDiagramMeta = {
  id?: string
  name: string
  domain?: string
  description?: string
  owner?: string
}

export type NetrinDiagramBoundary = {
  id: string
  label: string
  elementIds: string[]
}

export type NetrinDiagramElement = {
  id: string
  name: string
  description?: string
  category: DiagramElementCategory
  technology?: string
  boundaryId?: string
}

export type NetrinDiagramRelationship = {
  id?: string
  from: string
  to: string
  label: string
  technology?: string
}

export type NetrinDiagramLayout = Record<string, { x: number; y: number }>

export type NetrinDiagramFile = {
  version: 1
  kind: DiagramKind
  meta: NetrinDiagramMeta
  boundaries?: NetrinDiagramBoundary[]
  elements: NetrinDiagramElement[]
  relationships: NetrinDiagramRelationship[]
  layout?: NetrinDiagramLayout
}

export type DiagramIndexItem = {
  id: string
  name: string
  description: string
  type: string
  domain: string
  status: 'Published' | 'Draft' | 'In review'
  updatedAt: string
  owner: string
  kind: DiagramKind
}

export type StoredDiagram = {
  index: DiagramIndexItem
  model: NetrinDiagramFile
  layout: NetrinDiagramLayout
}