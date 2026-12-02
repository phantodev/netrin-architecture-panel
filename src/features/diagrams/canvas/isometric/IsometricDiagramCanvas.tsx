import type {
  NetrinDiagramFile,
  NetrinDiagramLayout,
  NetrinDiagramRelationship,
} from '#/features/diagrams/schema/netrin-diagram.types'
import { reorganizeDiagramLayout } from '#/features/diagrams/lib/diagram-layout'
import { Button } from '@heroui/react'
import { LayoutGrid, Minus, Pause, Play, Plus } from 'lucide-react'
import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'

import {
  type ConnectionPathHint,
  routeConnection,
} from '#/features/diagrams/engine/isometric/connection-router'
import {
  isLlmProvider,
  isObservabilityTarget,
  refineIsometricLayout,
} from '#/features/diagrams/lib/diagram-integration-layout'
import { resolveFlowStepKind } from '#/features/diagrams/lib/diagram-flow-kind'
import { resolveElementIconId } from '#/features/diagrams/engine/isometric/element-icon-map'
import { getAnchorScreen, getIconTopLeft } from '#/features/diagrams/engine/isometric/geometry'
import {
  buildIsometricGridLayout,
  type IsometricGridLayout,
} from '#/features/diagrams/engine/isometric/isometric-layout'
import {
  ISOMETRIC_ICON_RENDER_SIZE,
  screenToGrid,
  snapGridPosition,
} from '#/features/diagrams/engine/isometric/projection'
import {
  ISOMETRIC_COLORS,
  PACKET_COLORS,
  type PacketType,
} from '#/features/diagrams/engine/isometric/visual-tokens'
import { getIsometricIcon } from '#/features/icons/icon-registry'
const MIN_ZOOM = 0.55
const MAX_ZOOM = 1.4
const LABEL_GAP = 10
const LABEL_WIDTH = 164

type IsometricDiagramCanvasProps = {
  model: NetrinDiagramFile
  layout: NetrinDiagramLayout
  instanceId: string
}

function isActiveRelationship(relationship: NetrinDiagramRelationship): boolean {
  const label = relationship.label.toLowerCase()
  // Apenas rotas de polling ficam discretas; "Tracing LLM" → Langfuse deve aparecer ativa.
  if (label.includes('polling')) return false
  return true
}

function connectionPathHint(
  relationship: NetrinDiagramRelationship,
  elements: NetrinDiagramFile['elements'],
): ConnectionPathHint {
  const from = elements.find((element) => element.id === relationship.from)
  const to = elements.find((element) => element.id === relationship.to)
  if (!from || !to) return 'default'

  if (isObservabilityTarget(to)) return 'y-first'
  if (isLlmProvider(to) || isLlmProvider(from)) return 'x-first'

  const label = relationship.label.toLowerCase()
  if (
    label.includes('forward') ||
    label.includes('encaminha') ||
    label.includes('post') ||
    label.includes('requisição')
  ) {
    return 'x-first'
  }

  return 'default'
}

export function IsometricDiagramCanvas({
  model,
  layout: pixelLayout,
  instanceId,
}: IsometricDiagramCanvasProps) {
  const reactId = useId()
  const prefix = useMemo(() => `${instanceId}-${reactId.replace(/:/g, '')}`, [instanceId, reactId])
  const containerRef = useRef<HTMLDivElement>(null)
  const [gridLayout, setGridLayout] = useState<IsometricGridLayout>(() =>
    buildIsometricGridLayout(model, refineIsometricLayout(model, pixelLayout)),
  )
  const [zoom, setZoom] = useState(0.92)
  const [flowPlaying, setFlowPlaying] = useState(true)

  useEffect(() => {
    setGridLayout(buildIsometricGridLayout(model, refineIsometricLayout(model, pixelLayout)))
  }, [model, pixelLayout])

  const iconIds = useMemo(() => {
    const map = new Map<string, ReturnType<typeof resolveElementIconId>>()
    for (const element of model.elements) {
      map.set(element.id, resolveElementIconId(element))
    }
    return map
  }, [model.elements])

  const routedConnections = useMemo(() => {
    return model.relationships
      .map((relationship) => {
        const fromGrid = gridLayout[relationship.from]
        const toGrid = gridLayout[relationship.to]
        const fromIcon = iconIds.get(relationship.from)
        const toIcon = iconIds.get(relationship.to)
        if (!fromGrid || !toGrid || !fromIcon || !toIcon) return null

        const routed = routeConnection(
          fromGrid,
          toGrid,
          fromIcon,
          toIcon,
          connectionPathHint(relationship, model.elements),
        )
        return {
          relationship,
          routed,
          active: isActiveRelationship(relationship),
        }
      })
      .filter((item): item is NonNullable<typeof item> => Boolean(item))
  }, [gridLayout, iconIds, model.relationships])

  const bounds = useMemo(() => {
    const points = model.elements.map((element) => {
      const grid = gridLayout[element.id]
      if (!grid) return null
      const anchor = getAnchorScreen(grid)
      const topLeft = getIconTopLeft(anchor)
      return {
        minX: topLeft.x,
        minY: topLeft.y,
        maxX: topLeft.x + ISOMETRIC_ICON_RENDER_SIZE,
        maxY: topLeft.y + ISOMETRIC_ICON_RENDER_SIZE + 44,
      }
    })

    const valid = points.filter((point): point is NonNullable<typeof point> => Boolean(point))
    if (valid.length === 0) {
      return { width: 1200, height: 800, offsetX: 0, offsetY: 0 }
    }

    const minX = Math.min(...valid.map((p) => p.minX)) - 180
    const minY = Math.min(...valid.map((p) => p.minY)) - 120
    const maxX = Math.max(...valid.map((p) => p.maxX)) + 180
    const maxY = Math.max(...valid.map((p) => p.maxY)) + 120

    return {
      width: maxX - minX,
      height: maxY - minY,
      offsetX: minX,
      offsetY: minY,
    }
  }, [gridLayout, model.elements])

  const centerViewport = useCallback(() => {
    const container = containerRef.current
    if (!container) return

    const scaledWidth = bounds.width * zoom
    const scaledHeight = bounds.height * zoom

    container.scrollTo({
      left: Math.max(0, (scaledWidth - container.clientWidth) / 2),
      top: Math.max(0, (scaledHeight - container.clientHeight) / 3),
      behavior: 'smooth',
    })
  }, [bounds.height, bounds.width, zoom])

  useEffect(() => {
    centerViewport()
  }, [centerViewport, model.meta.name])

  const reorganize = () => {
    const nextPixelLayout = reorganizeDiagramLayout(model)
    setGridLayout(buildIsometricGridLayout(model, refineIsometricLayout(model, nextPixelLayout)))
    setZoom(0.92)
    requestAnimationFrame(() => centerViewport())
  }

  const beginDrag = (elementId: string, event: React.PointerEvent<SVGGElement>) => {
    const startGrid = gridLayout[elementId]
    if (!startGrid) return

    const originAnchor = getAnchorScreen(startGrid)
    const startX = event.clientX
    const startY = event.clientY

    const onMove = (moveEvent: PointerEvent) => {
      const nextAnchor = {
        x: originAnchor.x + (moveEvent.clientX - startX) / zoom,
        y: originAnchor.y + (moveEvent.clientY - startY) / zoom,
      }
      const nextGrid = snapGridPosition(screenToGrid(nextAnchor))
      setGridLayout((current) => ({ ...current, [elementId]: nextGrid }))
    }

    const onUp = () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
    }

    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
  }

  return (
    <div className="relative h-full min-h-0 w-full">
      <div
        ref={containerRef}
        className="h-full w-full overflow-auto"
        style={{ backgroundColor: ISOMETRIC_COLORS.background }}
      >
        <div
          className="relative origin-top-left"
          style={{
            width: bounds.width,
            height: bounds.height,
            transform: `scale(${zoom})`,
          }}
        >
          <svg
            width={bounds.width}
            height={bounds.height}
            viewBox={`${bounds.offsetX} ${bounds.offsetY} ${bounds.width} ${bounds.height}`}
            className="select-none"
            role="img"
            aria-label={`Diagrama isométrico ${model.meta.name}`}
          >
            <defs>
              <pattern
                id={`${prefix}-iso-grid`}
                width={TILE_WIDTH}
                height={TILE_HEIGHT}
                patternUnits="userSpaceOnUse"
              >
                <path
                  d={`M ${TILE_WIDTH / 2} 0 L ${TILE_WIDTH} ${TILE_HEIGHT / 2} L ${TILE_WIDTH / 2} ${TILE_HEIGHT} L 0 ${TILE_HEIGHT / 2} Z`}
                  fill="none"
                  stroke={ISOMETRIC_COLORS.gridLine}
                  strokeOpacity={ISOMETRIC_COLORS.gridLineOpacity}
                  strokeWidth={1}
                />
              </pattern>
              <filter id={`${prefix}-packet-glow`} x="-100%" y="-100%" width="300%" height="300%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <rect
              x={bounds.offsetX - 400}
              y={bounds.offsetY - 400}
              width={bounds.width + 800}
              height={bounds.height + 800}
              fill={`url(#${prefix}-iso-grid)`}
            />

            <g className="pointer-events-none">
              {routedConnections.map(({ relationship, routed, active }) => (
                <path
                  key={`${relationship.from}-${relationship.to}-${relationship.label}`}
                  d={routed.path}
                  fill="none"
                  stroke={active ? ISOMETRIC_COLORS.connectionActive : ISOMETRIC_COLORS.connectionInactive}
                  strokeWidth={active ? 2.25 : 1.25}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray={active ? undefined : '5 6'}
                  opacity={active ? 0.95 : 0.45}
                />
              ))}
            </g>

            {flowPlaying
              ? routedConnections.map(({ relationship, routed, active }, index) => {
                  if (!active || routed.length < 24) return null
                  const packetType = resolveFlowStepKind(relationship, model.elements)
                  const duration = Math.max(2.4, routed.length / 120)
                  return (
                    <g key={`packet-${relationship.from}-${relationship.to}`} className="pointer-events-none">
                      <circle r={4.5} fill={PACKET_COLORS[packetType]} filter={`url(#${prefix}-packet-glow)`}>
                        <animateMotion
                          dur={`${duration}s`}
                          repeatCount="indefinite"
                          path={routed.path}
                          begin={`${(index % 4) * 0.35}s`}
                        />
                      </circle>
                    </g>
                  )
                })
              : null}

            {model.elements.map((element) => {
              const grid = gridLayout[element.id]
              const iconId = iconIds.get(element.id)
              if (!grid || !iconId) return null

              const icon = getIsometricIcon(iconId)
              const anchor = getAnchorScreen(grid)
              const topLeft = getIconTopLeft(anchor)
              const labelY = topLeft.y + ISOMETRIC_ICON_RENDER_SIZE + LABEL_GAP

              return (
                <g
                  key={element.id}
                  className="cursor-grab active:cursor-grabbing"
                  onPointerDown={(event) => {
                    event.currentTarget.setPointerCapture(event.pointerId)
                    beginDrag(element.id, event)
                  }}
                >
                  <image
                    href={icon.src}
                    x={topLeft.x}
                    y={topLeft.y}
                    width={ISOMETRIC_ICON_RENDER_SIZE}
                    height={ISOMETRIC_ICON_RENDER_SIZE}
                    preserveAspectRatio="xMidYMid meet"
                  />
                  <foreignObject
                    x={anchor.x - LABEL_WIDTH / 2}
                    y={labelY}
                    width={LABEL_WIDTH}
                    height={42}
                    className="pointer-events-none overflow-visible"
                  >
                    <div className="text-center">
                      <p className="truncate text-[12px] font-semibold leading-tight text-[#F8FAFC]">
                        {element.name}
                      </p>
                      <p className="truncate text-[10px] text-[#94A3B8]">
                        {element.technology ?? element.description ?? icon.name}
                      </p>
                    </div>
                  </foreignObject>
                </g>
              )
            })}
          </svg>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-4 start-4 z-50">
        <div className="pointer-events-auto rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-[10px] text-white/80 backdrop-blur-md">
          <p className="mb-1.5 font-semibold uppercase tracking-wider text-white/50">Fluxo</p>
          <ul className="flex flex-col gap-1">
            {(
              [
                ['request', 'Request'],
                ['data', 'Data'],
                ['response', 'Response'],
                ['error', 'Error'],
                ['warning', 'Warning'],
              ] as const
            ).map(([type, label]) => (
              <li key={type} className="flex items-center gap-2">
                <span
                  className="size-2 shrink-0 rounded-full"
                  style={{ backgroundColor: PACKET_COLORS[type] }}
                  aria-hidden
                />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-4 end-4 z-50">
        <div className="pointer-events-auto flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-black/45 p-1 shadow-lg backdrop-blur-md">
          <Button
            isIconOnly
            aria-label={flowPlaying ? 'Pausar animação' : 'Reproduzir animação'}
            size="sm"
            variant="secondary"
            onPress={() => setFlowPlaying((value) => !value)}
          >
            {flowPlaying ? <Pause className="size-4" /> : <Play className="size-4" />}
          </Button>
          <Button
            isIconOnly
            aria-label="Zoom out"
            size="sm"
            variant="secondary"
            onPress={() => setZoom((value) => Math.max(MIN_ZOOM, value - 0.08))}
          >
            <Minus className="size-4" />
          </Button>
          <span className="min-w-12 select-none text-center text-xs font-semibold text-white/85">
            {Math.round(zoom * 100)}%
          </span>
          <Button
            isIconOnly
            aria-label="Zoom in"
            size="sm"
            variant="secondary"
            onPress={() => setZoom((value) => Math.min(MAX_ZOOM, value + 0.08))}
          >
            <Plus className="size-4" />
          </Button>
          <span className="mx-0.5 h-7 w-px shrink-0 bg-white/20" aria-hidden />
          <Button size="sm" variant="secondary" onPress={reorganize}>
            <LayoutGrid className="size-4" />
            Reorganize
          </Button>
        </div>
      </div>

      <div className="pointer-events-none absolute left-4 top-4 z-40 text-[10px] font-medium uppercase tracking-[0.2em] text-white/35">
        System topology
      </div>
    </div>
  )
}

const TILE_WIDTH = 64
const TILE_HEIGHT = 32