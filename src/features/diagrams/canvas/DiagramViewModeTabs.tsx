import { Tabs } from '@heroui/react'

import {
  DIAGRAM_VIEW_LABELS,
  DIAGRAM_VIEW_MODES,
  type DiagramViewMode,
} from '#/features/diagrams/types/diagram-view-mode'

const viewTabsListClass = [
  '!min-w-0 w-fit max-w-full flex-nowrap',
  'flex flex-row items-center gap-1 rounded-xl border border-netrin-border bg-netrin-surface-elevated/60 p-1',
  '**:data-[slot=tabs-tab]:rounded-lg',
  '**:data-[slot=tabs-tab]:bg-transparent',
  '**:data-[slot=tabs-tab]:px-3',
  '**:data-[slot=tabs-tab]:py-1.5',
  '**:data-[slot=tabs-tab]:text-xs',
  '**:data-[slot=tabs-tab]:text-netrin-muted',
  '**:data-[slot=tabs-tab]:data-[selected=true]:font-medium',
  '**:data-[slot=tabs-tab]:data-[selected=true]:text-white',
  '**:data-[slot=tabs-tab]:shadow-none',
  '**:data-[slot=tabs-indicator]:rounded-lg',
  '**:data-[slot=tabs-indicator]:bg-primary-500',
  '**:data-[slot=tabs-indicator]:shadow-none',
  '**:data-[slot=tabs-tab]:!w-auto',
  '**:data-[slot=tabs-tab]:flex-none',
  '**:data-[slot=tabs-tab]:whitespace-nowrap',
].join(' ')

export type DiagramViewModeTabsProps = {
  value: DiagramViewMode
  onChange: (mode: DiagramViewMode) => void
}

export function DiagramViewModeTabs({ value, onChange }: DiagramViewModeTabsProps) {
  return (
    <Tabs
      className="w-fit max-w-full"
      variant="primary"
      selectedKey={value}
      onSelectionChange={(key) => {
        if (typeof key === 'string') onChange(key as DiagramViewMode)
      }}
    >
      <Tabs.ListContainer className="w-fit max-w-full bg-transparent">
        <Tabs.List aria-label="Modo de visualização" className={viewTabsListClass}>
          {DIAGRAM_VIEW_MODES.map((mode) => (
            <Tabs.Tab key={mode} id={mode} className="!w-auto flex-none shrink-0">
              {DIAGRAM_VIEW_LABELS[mode]}
              <Tabs.Indicator />
            </Tabs.Tab>
          ))}
        </Tabs.List>
      </Tabs.ListContainer>
    </Tabs>
  )
}