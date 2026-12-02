import { Input, Label, Tabs } from '@heroui/react'
import { Search, Shapes } from 'lucide-react'
import { useMemo, useState } from 'react'

import { IsometricIcon } from '#/features/icons/IsometricIcon'
import { isometricIconCatalog, searchIsometricIcons } from '#/features/icons/icon-registry'
import {
  ICON_CATEGORIES,
  ICON_CATEGORY_LABELS,
  ICON_STATUSES,
  ICON_VIEWBOX_SIZE,
  type IconCategory,
  type IconStatus,
  type IsometricIconDefinition,
} from '#/features/icons/types'

type CategoryFilterKey = IconCategory | 'all'

const pillTabsListBaseClass = [
  'flex flex-row items-center gap-1 rounded-xl border border-netrin-border bg-netrin-surface-elevated/60 p-1',
  '**:data-[slot=tabs-tab]:rounded-lg',
  '**:data-[slot=tabs-tab]:bg-transparent',
  '**:data-[slot=tabs-tab]:px-3',
  '**:data-[slot=tabs-tab]:py-1.5',
  '**:data-[slot=tabs-tab]:text-xs',
  '**:data-[slot=tabs-tab]:text-netrin-muted',
  '**:data-[slot=tabs-tab]:opacity-100',
  '**:data-[slot=tabs-tab]:transition-colors',
  '**:data-[slot=tabs-tab]:data-[hovered=true]:not-data-[selected=true]:bg-netrin-surface',
  '**:data-[slot=tabs-tab]:data-[hovered=true]:not-data-[selected=true]:text-white',
  '**:data-[slot=tabs-tab]:data-[selected=true]:font-medium',
  '**:data-[slot=tabs-tab]:data-[selected=true]:text-white',
  '**:data-[slot=tabs-tab]:shadow-none',
  '**:data-[slot=tabs-indicator]:rounded-lg',
  '**:data-[slot=tabs-indicator]:bg-primary-500',
  '**:data-[slot=tabs-indicator]:shadow-none',
].join(' ')

const statusTabsListClass = [
  'w-full min-w-full flex-nowrap',
  pillTabsListBaseClass,
  '**:data-[slot=tabs-tab]:min-w-0',
  '**:data-[slot=tabs-tab]:flex-1',
  '**:data-[slot=tabs-tab]:capitalize',
].join(' ')

const categoryTabsListClass = [
  '!min-w-0 w-max max-w-full flex-nowrap',
  pillTabsListBaseClass,
  '**:data-[slot=tabs-tab]:!w-auto',
  '**:data-[slot=tabs-tab]:!max-w-none',
  '**:data-[slot=tabs-tab]:flex-none',
  '**:data-[slot=tabs-tab]:shrink-0',
  '**:data-[slot=tabs-tab]:whitespace-nowrap',
].join(' ')

const categoryFilterTabs: readonly { id: CategoryFilterKey; label: string }[] = [
  { id: 'all', label: `Todas (${isometricIconCatalog.length})` },
  ...ICON_CATEGORIES.map((cat) => ({
    id: cat,
    label: ICON_CATEGORY_LABELS[cat],
  })),
]

function GalleryCard({
  icon,
  previewStatus,
}: {
  icon: IsometricIconDefinition
  previewStatus: IconStatus
}) {
  return (
    <article className="flex flex-col gap-3 rounded-xl border border-netrin-border bg-netrin-surface-elevated/60 p-4 shadow-sm">
      <div className="flex min-h-32 items-center justify-center rounded-lg bg-netrin-surface ring-1 ring-netrin-border p-2">
        <IsometricIcon iconId={icon.id} size={ICON_VIEWBOX_SIZE} status={previewStatus} />
      </div>

      <div className="flex flex-col gap-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm font-semibold text-white">
            {icon.name}
            <span className="font-normal text-netrin-muted"> - {icon.id}</span>
          </h3>
          <span
            className="mt-1 size-2.5 shrink-0 rounded-full ring-2 ring-white/10"
            style={{ backgroundColor: icon.color }}
            title={icon.color}
            aria-hidden
          />
        </div>
        <p className="line-clamp-2 text-xs text-netrin-muted">{icon.description}</p>
        <span className="mt-1 inline-flex w-fit items-center rounded-lg bg-primary-500 px-2.5 py-1 text-[11px] font-medium text-white">
          {ICON_CATEGORY_LABELS[icon.category]}
        </span>
      </div>

      <div className="border-t border-netrin-border/80 pt-3 text-xs text-netrin-muted">
        <p className="mb-2 text-[11px] font-medium uppercase tracking-wide text-foreground/70">
          Status preview
        </p>
        <div className="flex flex-wrap items-center justify-between gap-2">
          {ICON_STATUSES.map((status) => (
            <div key={status} className="flex flex-col items-center gap-1">
              <IsometricIcon iconId={icon.id} size={40} status={status} />
              <span className="text-[10px] uppercase tracking-wide">{status}</span>
            </div>
          ))}
        </div>
      </div>
    </article>
  )
}

export function IconGalleryPage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<CategoryFilterKey>('all')
  const [previewStatus, setPreviewStatus] = useState<IconStatus>('idle')

  const filteredIcons = useMemo(() => {
    const searched = query.trim() ? searchIsometricIcons(query) : isometricIconCatalog
    if (category === 'all') return searched
    return searched.filter((icon) => icon.category === category)
  }, [category, query])

  return (
    <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-8 px-6 py-8">
      <header className="flex flex-col gap-3">
        <div className="flex items-center gap-2 text-primary-200">
          <Shapes className="size-5" strokeWidth={1.75} />
          <span className="text-xs font-medium uppercase tracking-widest">Design system</span>
        </div>
        <h1 className="text-2xl font-semibold tracking-tight text-white">Icon Gallery</h1>
        <p className="max-w-2xl text-sm text-netrin-muted">
          Biblioteca isométrica para diagramas de arquitetura — validação visual, metadados de
          ancoragem e estados externos ao SVG.
        </p>
      </header>

      <section className="rounded-xl border border-netrin-border bg-netrin-surface p-5">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="flex flex-col gap-2 lg:col-span-7">
            <Label htmlFor="icon-search" className="text-sm text-foreground/90">
              Buscar
            </Label>
            <div className="relative w-full">
              <Search className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-netrin-muted" />
              <Input
                id="icon-search"
                className="w-full ps-9"
                placeholder="Nome ou keyword…"
                type="search"
                variant="secondary"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 lg:col-span-5">
            <Label className="text-sm text-foreground/90">Status na grade</Label>
            <Tabs
              className="w-full"
              variant="primary"
              selectedKey={previewStatus}
              onSelectionChange={(key) => {
                if (typeof key === 'string') setPreviewStatus(key as IconStatus)
              }}
            >
              <Tabs.ListContainer className="w-full bg-transparent">
                <Tabs.List aria-label="Status na grade" className={statusTabsListClass}>
                  {ICON_STATUSES.map((status) => (
                    <Tabs.Tab key={status} id={status}>
                      {status}
                      <Tabs.Indicator />
                    </Tabs.Tab>
                  ))}
                </Tabs.List>
              </Tabs.ListContainer>
            </Tabs>
          </div>
        </div>
      </section>

      <Tabs
        className="w-fit max-w-full"
        variant="primary"
        selectedKey={category}
        onSelectionChange={(key) => {
          if (typeof key === 'string') setCategory(key as CategoryFilterKey)
        }}
      >
        <Tabs.ListContainer className="w-fit max-w-full bg-transparent">
          <Tabs.List aria-label="Filtrar por categoria" className={categoryTabsListClass}>
            {categoryFilterTabs.map((tab) => (
              <Tabs.Tab key={tab.id} id={tab.id} className="!w-auto flex-none shrink-0 whitespace-nowrap">
                {tab.label}
                <Tabs.Indicator />
              </Tabs.Tab>
            ))}
          </Tabs.List>
        </Tabs.ListContainer>
      </Tabs>

      {filteredIcons.length === 0 ? (
        <p className="text-sm text-netrin-muted">Nenhum ícone encontrado para os filtros atuais.</p>
      ) : (
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredIcons.map((icon) => (
            <GalleryCard key={icon.id} icon={icon} previewStatus={previewStatus} />
          ))}
        </section>
      )}
    </div>
  )
}