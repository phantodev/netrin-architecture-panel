import type {
  NetrinDiagramBoundary,
  NetrinDiagramElement,
  NetrinDiagramFile,
  NetrinDiagramLayout,
  NetrinDiagramRelationship,
} from '#/features/diagrams/schema/netrin-diagram.types'
import { Button } from '@heroui/react'
import {
  DIAGRAM_CARD_HEIGHT,
  DIAGRAM_CARD_WIDTH,
  reorganizeDiagramLayout,
} from '#/features/diagrams/lib/diagram-layout'
import { Database, Globe, LayoutGrid, Layers3, Minus, Plus, User } from 'lucide-react'
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'

import { categoryCardStyles } from '#/features/diagrams/canvas/diagram-node-styles'

const BOUNDARY_PADDING = 36
const BOUNDARY_LABEL_HEIGHT = 24
const MIN_ZOOM = 0.45
const MAX_ZOOM = 1.35

type ContextDiagramCanvasProps = {
  model: NetrinDiagramFile
  layout: NetrinDiagramLayout
  onLayoutChange: (layout: NetrinDiagramLayout) => void
}

type NodeRect = {
  id: string
  x: number
  y: number
  width: number
  height: number
  cx: number
  cy: number
}

export function ContextDiagramCanvas({
  model,
  layout,
  onLayoutChange,
}: ContextDiagramCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [positions, setPositions] = useState<NetrinDiagramLayout>(layout)
  const [zoom, setZoom] = useState(0.92)

  useEffect(() => {
    setPositions(layout)
  }, [layout])

  const nodeRects = useMemo(() => {
    return model.elements.map((element) => {
      const point = positions[element.id] ?? { x: 64, y: 64 }
      return {
        id: element.id,
        x: point.x,
        y: point.y,
        width: DIAGRAM_CARD_WIDTH,
        height: DIAGRAM_CARD_HEIGHT,
        cx: point.x + DIAGRAM_CARD_WIDTH / 2,
        cy: point.y + DIAGRAM_CARD_HEIGHT / 2,
      } satisfies NodeRect
    })
  }, [model.elements, positions])

  const rectById = useMemo(
    () => new Map(nodeRects.map((rect) => [rect.id, rect])),
    [nodeRects],
  )

  const boundaries = useMemo(
    () => computeBoundaryFrames(model.boundaries ?? [], rectById),
    [model.boundaries, rectById],
  )

  const canvasSize = useMemo(
    () => computeCanvasSize(nodeRects, boundaries),
    [nodeRects, boundaries],
  )

  const centerViewport = useCallback(() => {
    const container = containerRef.current
    if (!container) return

    const scaledWidth = canvasSize.width * zoom
    const scaledHeight = canvasSize.height * zoom

    container.scrollTo({
      left: Math.max(0, (scaledWidth - container.clientWidth) / 2),
      top: Math.max(0, (scaledHeight - container.clientHeight) / 3),
      behavior: 'smooth',
    })
  }, [canvasSize.height, canvasSize.width, zoom])

  useLayoutEffect(() => {
    centerViewport()
  }, [canvasSize.width, canvasSize.height, model.meta.name, centerViewport])

  const applyPositions = useCallback(
    (next: NetrinDiagramLayout) => {
      setPositions(next)
      onLayoutChange(next)
    },
    [onLayoutChange],
  )

  const handleReorganize = () => {
    const next = reorganizeDiagramLayout(model)
    setZoom(0.92)
    applyPositions(next)
    requestAnimationFrame(() => centerViewport())
  }

  const beginDrag = (
    elementId: string,
    event: React.PointerEvent<HTMLDivElement>,
  ) => {
    const origin = positions[elementId] ?? { x: 0, y: 0 }
    const startX = event.clientX
    const startY = event.clientY

    const onMove = (moveEvent: PointerEvent) => {
      setPositions((prev) => ({
        ...prev,
        [elementId]: {
          x: Math.max(8, origin.x + (moveEvent.clientX - startX) / zoom),
          y: Math.max(8, origin.y + (moveEvent.clientY - startY) / zoom),
        },
      }))
    }

    const onUp = () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      setPositions((latest) => {
        onLayoutChange(latest)
        return latest
      })
    }

    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
  }

  return (
    <div className="relative h-full min-h-0 w-full">
      <div
        ref={containerRef}
        className="h-full w-full overflow-auto bg-[#14101e]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgb(255 255 255 / 0.08) 1px, transparent 0)',
          backgroundSize: `${24 * zoom}px ${24 * zoom}px`,
        }}
      >
        <div
          data-diagram-stage
          className="relative origin-top-left"
          style={{
            width: canvasSize.width,
            height: canvasSize.height,
            transform: `scale(${zoom})`,
          }}
        >
        <svg
          className="pointer-events-none absolute inset-0 z-10"
          width={canvasSize.width}
          height={canvasSize.height}
          aria-hidden
        >
          <defs>
            <marker
              id="edge-arrow"
              markerWidth="8"
              markerHeight="8"
              refX="6"
              refY="4"
              orient="auto"
            >
              <path d="M0,0 L8,4 L0,8 z" fill="rgb(255 255 255 / 0.35)" />
            </marker>
          </defs>

          {model.relationships.map((relationship) => (
            <RelationshipEdge
              key={`${relationship.from}-${relationship.to}-${relationship.label}`}
              relationship={relationship}
              from={rectById.get(relationship.from)}
              to={rectById.get(relationship.to)}
            />
          ))}
        </svg>

        {boundaries.map((boundary) => (
          <div
            key={boundary.id}
            className="pointer-events-none absolute z-0 rounded-2xl border-2 border-dashed border-primary-400/40 bg-primary-500/[0.05] shadow-[inset_0_0_40px_rgba(79,22,157,0.08)]"
            style={{
              left: boundary.x,
              top: boundary.y,
              width: boundary.width,
              height: boundary.height,
            }}
          >
            <span className="absolute start-4 top-2 rounded-md bg-primary-700/90 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary-100">
              {boundary.label}
            </span>
          </div>
        ))}

        {model.elements.map((element) => {
          const rect = rectById.get(element.id)
          if (!rect) return null

          return (
            <DiagramNodeCard
              key={element.id}
              element={element}
              x={rect.x}
              y={rect.y}
              onPointerDown={(event) => {
                event.currentTarget.setPointerCapture(event.pointerId)
                beginDrag(element.id, event)
              }}
            />
          )
        })}
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-4 start-4 z-50">
        <div className="pointer-events-auto flex flex-wrap items-center gap-1 rounded-xl border border-primary-500/35 bg-primary-950/90 p-1 shadow-lg shadow-primary-950/40 backdrop-blur-md">
          <Button
            isIconOnly
            aria-label="Zoom out"
            size="sm"
            variant="secondary"
            onPress={() => setZoom((value) => Math.max(MIN_ZOOM, value - 0.08))}
          >
            <Minus className="size-4" />
          </Button>
          <span className="min-w-12 select-none text-center text-xs font-semibold text-primary-100">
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
          <span
            className="mx-0.5 h-7 w-px shrink-0 bg-primary-500/35"
            aria-hidden
          />
          <Button size="sm" variant="secondary" onPress={handleReorganize}>
            <LayoutGrid className="size-4" />
            Reorganize
          </Button>
        </div>
      </div>
    </div>
  )
}

function DiagramNodeCard({
  element,
  x,
  y,
  onPointerDown,
}: {
  element: NetrinDiagramElement
  x: number
  y: number
  onPointerDown: (event: React.PointerEvent<HTMLDivElement>) => void
}) {
  const styles = categoryCardStyles[element.category] ?? categoryCardStyles.app

  return (
    <div
      className={`absolute z-20 box-border cursor-grab touch-none rounded-xl border p-3 active:cursor-grabbing ${styles.card}`}
      style={{
        left: x,
        top: y,
        width: DIAGRAM_CARD_WIDTH,
        height: DIAGRAM_CARD_HEIGHT,
      }}
      onPointerDown={onPointerDown}
    >
      <span
        className={`mb-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wide ${styles.badge}`}
      >
        {categoryIcon(element.category, styles.icon)}
        {categoryLabel(element.category)}
      </span>
      <p className="line-clamp-2 text-sm font-semibold leading-tight text-white">
        {element.name}
      </p>
      {element.description ? (
        <p className="mt-1 line-clamp-2 text-xs leading-snug text-white/65">
          {element.description}
        </p>
      ) : null}
      {element.technology ? (
        <p className="mt-1.5 text-[10px] text-white/45">[{element.technology}]</p>
      ) : null}
    </div>
  )
}

function RelationshipEdge({
  relationship,
  from,
  to,
}: {
  relationship: NetrinDiagramRelationship
  from?: NodeRect
  to?: NodeRect
}) {
  if (!from || !to) return null

  const start = pickAnchor(from, to)
  const end = pickAnchor(to, from)
  const labelPoint = offsetEdgeLabel(start, end, relationship.label)

  return (
    <g>
      <line
        x1={start.x}
        y1={start.y}
        x2={end.x}
        y2={end.y}
        stroke="rgb(255 255 255 / 0.3)"
        strokeWidth={1.5}
        markerEnd="url(#edge-arrow)"
      />
      <rect
        x={labelPoint.x - labelPoint.width / 2}
        y={labelPoint.y - 14}
        width={labelPoint.width}
        height={16}
        rx={4}
        fill="rgb(20 16 30 / 0.88)"
      />
      <text
        x={labelPoint.x}
        y={labelPoint.y - 2}
        textAnchor="middle"
        className="fill-white/70 text-[10px]"
      >
        {relationship.label}
      </text>
    </g>
  )
}

function offsetEdgeLabel(
  start: { x: number; y: number },
  end: { x: number; y: number },
  label: string,
) {
  const dx = end.x - start.x
  const dy = end.y - start.y
  const length = Math.hypot(dx, dy) || 1
  const along = 0.32
  const baseX = start.x + dx * along
  const baseY = start.y + dy * along
  const offset = 22
  const nx = (-dy / length) * offset
  const ny = (dx / length) * offset
  const width = Math.min(200, Math.max(88, label.length * 5.6))

  return {
    x: baseX + nx,
    y: baseY + ny,
    width,
  }
}

function pickAnchor(source: NodeRect, target: NodeRect) {
  const dx = target.cx - source.cx
  const dy = target.cy - source.cy

  if (Math.abs(dx) > Math.abs(dy)) {
    return dx > 0
      ? { x: source.x + source.width, y: source.cy }
      : { x: source.x, y: source.cy }
  }

  return dy > 0
    ? { x: source.cx, y: source.y + source.height }
    : { x: source.cx, y: source.y }
}

function computeBoundaryFrames(
  boundaries: NetrinDiagramBoundary[],
  rectById: Map<string, NodeRect>,
) {
  return boundaries
    .map((boundary) => {
      const rects = boundary.elementIds
        .map((id) => rectById.get(id))
        .filter((rect): rect is NodeRect => Boolean(rect))

      if (rects.length === 0) return null

      const minX = Math.min(...rects.map((rect) => rect.x)) - BOUNDARY_PADDING
      const minY =
        Math.min(...rects.map((rect) => rect.y)) -
        BOUNDARY_PADDING -
        BOUNDARY_LABEL_HEIGHT
      const maxX =
        Math.max(...rects.map((rect) => rect.x + rect.width)) + BOUNDARY_PADDING
      const maxY =
        Math.max(...rects.map((rect) => rect.y + rect.height)) + BOUNDARY_PADDING

      return {
        id: boundary.id,
        label: boundary.label,
        x: minX,
        y: minY,
        width: maxX - minX,
        height: maxY - minY,
      }
    })
    .filter((frame): frame is NonNullable<typeof frame> => Boolean(frame))
}

function computeCanvasSize(
  nodes: NodeRect[],
  boundaries: ReturnType<typeof computeBoundaryFrames>,
) {
  const nodeMaxX = Math.max(...nodes.map((node) => node.x + node.width), 1080)
  const nodeMaxY = Math.max(...nodes.map((node) => node.y + node.height), 720)
  const boundaryMaxX = Math.max(...boundaries.map((b) => b.x + b.width), 0)
  const boundaryMaxY = Math.max(...boundaries.map((b) => b.y + b.height), 0)

  return {
    width: Math.max(nodeMaxX, boundaryMaxX) + 96,
    height: Math.max(nodeMaxY, boundaryMaxY) + 96,
  }
}

function categoryLabel(category: NetrinDiagramElement['category']) {
  switch (category) {
    case 'store':
      return 'Store'
    case 'external':
      return 'External system'
    case 'person':
      return 'Person'
    case 'system':
      return 'System'
    default:
      return 'App'
  }
}

function categoryIcon(category: NetrinDiagramElement['category'], className: string) {
  switch (category) {
    case 'store':
      return <Database className={`size-3.5 ${className}`} aria-hidden />
    case 'external':
      return <Globe className={`size-3.5 ${className}`} aria-hidden />
    case 'person':
      return <User className={`size-3.5 ${className}`} aria-hidden />
    default:
      return <Layers3 className={`size-3.5 ${className}`} aria-hidden />
  }
}
