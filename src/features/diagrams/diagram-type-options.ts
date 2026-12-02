export type DiagramTypeOption = {
  id: string
  title: string
  description: string
}

export const diagramTypeOptions: DiagramTypeOption[] = [
  {
    id: 'context',
    title: 'Context diagram',
    description: 'Show business value provided to your users.',
  },
  {
    id: 'app',
    title: 'App diagram',
    description: 'Show deployable/runnable objects in a system.',
  },
  {
    id: 'component',
    title: 'Component diagram',
    description: 'Show code structure within apps/stores.',
  },
]

export function getDiagramTypeById(id: string) {
  return diagramTypeOptions.find((option) => option.id === id)
}