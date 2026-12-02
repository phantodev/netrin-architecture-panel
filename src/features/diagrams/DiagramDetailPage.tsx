import { Link, useParams } from '@tanstack/react-router'
import { Button, Chip } from '@heroui/react'
import { ChevronRight, GitBranch, Layers3 } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'

import { ContextDiagramCanvas } from '#/features/diagrams/canvas/ContextDiagramCanvas'
import { DiagramViewModeTabs } from '#/features/diagrams/canvas/DiagramViewModeTabs'
import { DirectionDiagramCanvas } from '#/features/diagrams/canvas/DirectionDiagramCanvas'
import { IsometricDiagramCanvas } from '#/features/diagrams/canvas/isometric/IsometricDiagramCanvas'
import type { DiagramViewMode } from '#/features/diagrams/types/diagram-view-mode'
import {
  getStoredDiagram,
  updateDiagramLayout,
} from '#/features/diagrams/store/diagrams-repository'
import type { StoredDiagram } from '#/features/diagrams/schema/netrin-diagram.types'

export function DiagramDetailPage() {
  const { diagramId } = useParams({ from: '/diagrams/$diagramId' })
  const [diagram, setDiagram] = useState<StoredDiagram | null>(null)
  const [loaded, setLoaded] = useState(false)
  const [viewMode, setViewMode] = useState<DiagramViewMode>('basic')

  useEffect(() => {
    setDiagram(getStoredDiagram(diagramId))
    setLoaded(true)
  }, [diagramId])

  const handleLayoutChange = useCallback(
    (layout: StoredDiagram['layout']) => {
      updateDiagramLayout(diagramId, layout)
      setDiagram((current) => {
        if (!current) return current
        return { ...current, layout, model: { ...current.model, layout } }
      })
    },
    [diagramId],
  )

  if (!loaded) {
    return (
      <motionlessCenter className="flex h-[calc(100vh-3.5rem)] items-center justify-center text-sm text-muted">
        Carregando diagrama...
      </motionlessCenter>
    )
  }

  if (!diagram) {
    return (
      <motionlessCenter className="flex h-[calc(100vh-3.5rem)] flex-col items-center justify-center gap-3 px-6 text-center">
        <p className="text-lg font-medium text-foreground">Diagrama não encontrado</p>
        <p className="max-w-md text-sm text-muted">
          Importe um arquivo JSON pelo botão <strong>Create diagram</strong> na lista, ou use o
          exemplo em <code className="text-primary-200">/examples/pipeline-ia-context.diagram.json</code>.
        </p>
        <Link
          to="/diagrams"
          className="inline-flex h-9 items-center rounded-lg bg-default px-4 text-sm text-foreground hover:bg-default/80"
        >
          Voltar para Diagrams
        </Link>
      </motionlessCenter>
    )
  }

  return (
    <motionlessWrap className="relative flex h-[calc(100vh-3.5rem)] min-h-0 flex-col">
      <header className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-netrin-border px-6 py-3">
        <div className="flex min-w-0 flex-wrap items-center gap-2 text-sm">
          <Link
            to="/diagrams"
            className="text-muted transition-colors hover:text-foreground"
          >
            Diagrams
          </Link>
          <ChevronRight className="size-4 text-muted" aria-hidden />
          <span className="truncate font-medium text-foreground">{diagram.index.name}</span>
          <Chip size="sm" variant="soft">
            <Chip.Label>Drafts</Chip.Label>
          </Chip>
        </div>

        <motionlessActions className="flex flex-wrap items-center gap-2">
          <DiagramViewModeTabs value={viewMode} onChange={setViewMode} />
          <Button size="sm" variant="secondary" isDisabled>
            <GitBranch className="size-4" />
            Flows
          </Button>
          <Button size="sm" variant="secondary" isDisabled>
            Filter
          </Button>
          <Chip size="sm" variant="soft">
            <Chip.Label>{diagram.index.domain}</Chip.Label>
          </Chip>
          <Chip size="sm" variant="soft" color="success">
            <Chip.Label>{diagram.index.type}</Chip.Label>
          </Chip>
        </motionlessActions>
      </header>

      <div className="relative min-h-0 flex-1 overflow-hidden">
        {viewMode === 'basic' ? (
          <ContextDiagramCanvas
            model={diagram.model}
            layout={diagram.layout}
            onLayoutChange={handleLayoutChange}
          />
        ) : null}
        {viewMode === 'direction' ? <DirectionDiagramCanvas model={diagram.model} /> : null}
        {viewMode === 'isometric' ? (
          <IsometricDiagramCanvas
            model={diagram.model}
            layout={diagram.layout}
            instanceId={diagram.index.id}
          />
        ) : null}
      </div>

      <h2 className="sr-only">Legenda do canvas</h2>
      <div
        role="status"
        className="pointer-events-none absolute bottom-4 start-1/2 z-40 hidden max-w-[min(42rem,calc(100%-12rem))] -translate-x-1/2 text-balance rounded-full border border-white/10 bg-black/35 px-4 py-1.5 text-center text-[11px] leading-snug text-white/60 backdrop-blur-sm lg:block"
      >
        <Layers3 className="mb-px mr-1 inline size-3 align-text-bottom" aria-hidden />
        {viewMode === 'basic'
          ? 'Arraste os cards para ajustar o layout (somente visual)'
          : viewMode === 'isometric'
            ? 'Modo isométrico · arraste os ícones com snap na grade'
            : 'Modo direção · sequência conforme a ordem das relações no JSON'}
        <span className="mx-1.5 text-white/35" aria-hidden>
          ·
        </span>
        Somente leitura · reimporte o arquivo para atualizar o modelo
      </div>
    </motionlessWrap>
  )
}

function motionlessCenter(props: {
  children: React.ReactNode
  className?: string
}) {
  return <div {...props} />
}

function motionlessWrap(props: { children: React.ReactNode; className?: string }) {
  return <div {...props} />
}

function motionlessActions(props: { children: React.ReactNode; className?: string }) {
  return <div {...props} />
}
