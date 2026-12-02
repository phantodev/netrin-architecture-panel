import type { NetrinDiagramFile } from '#/features/diagrams/schema/netrin-diagram.types'
import {
  buildDirectionFlow,
  orderParticipantsForDirection,
} from '#/features/diagrams/lib/build-direction-flow'
import { PACKET_COLORS } from '#/features/diagrams/engine/isometric/visual-tokens'
import { useMemo } from 'react'

const LANE_WIDTH = 156
const LANE_GAP = 20
const STEP_HEIGHT = 68
const HEADER_HEIGHT = 88
const PAD_X = 56
const PAD_Y = 28
const STEP_NUM_WIDTH = 36

type DirectionDiagramCanvasProps = {
  model: NetrinDiagramFile
}

export function DirectionDiagramCanvas({ model }: DirectionDiagramCanvasProps) {
  const steps = useMemo(() => buildDirectionFlow(model), [model])
  const participants = useMemo(() => orderParticipantsForDirection(model), [model])
  const laneIndex = useMemo(
    () => new Map(participants.map((element, index) => [element.id, index])),
    [participants],
  )

  const laneCenter = (index: number) =>
    PAD_X + STEP_NUM_WIDTH + index * (LANE_WIDTH + LANE_GAP) + LANE_WIDTH / 2

  const width =
    PAD_X * 2 +
    STEP_NUM_WIDTH +
    participants.length * LANE_WIDTH +
    Math.max(0, participants.length - 1) * LANE_GAP
  const height = PAD_Y * 2 + HEADER_HEIGHT + steps.length * STEP_HEIGHT + 40

  if (steps.length === 0) {
    return (
      <div className="flex h-full items-center justify-center bg-[#14101e] text-sm text-netrin-muted">
        Nenhuma relação para montar o fluxo direcional.
      </div>
    )
  }

  return (
    <div className="h-full min-h-0 w-full overflow-auto bg-[#14101e]">
      <svg
        width={Math.max(width, 720)}
        height={Math.max(height, 420)}
        className="block min-w-full"
        role="img"
        aria-label={`Fluxo direcional: ${model.meta.name}`}
      >
        <defs>
          <marker
            id="dir-arrow"
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
          </marker>
        </defs>

        {participants.map((participant, index) => {
          const x = PAD_X + STEP_NUM_WIDTH + index * (LANE_WIDTH + LANE_GAP)
          const cx = laneCenter(index)
          return (
            <g key={participant.id}>
              <line
                x1={cx}
                y1={PAD_Y + HEADER_HEIGHT - 8}
                x2={cx}
                y2={height - PAD_Y}
                stroke="#334155"
                strokeWidth={1}
                strokeDasharray="4 6"
                opacity={0.85}
              />
              <rect
                x={x}
                y={PAD_Y}
                width={LANE_WIDTH}
                height={HEADER_HEIGHT - 20}
                rx={10}
                fill="#0f172a"
                stroke="#334155"
                strokeWidth={1}
              />
              <text
                x={x + LANE_WIDTH / 2}
                y={PAD_Y + 26}
                textAnchor="middle"
                className="fill-slate-100 text-[11px] font-semibold"
              >
                {truncate(participant.name, 20)}
              </text>
              <text
                x={x + LANE_WIDTH / 2}
                y={PAD_Y + 44}
                textAnchor="middle"
                className="fill-slate-500 text-[9px]"
              >
                {truncate(participant.technology ?? participant.category, 22)}
              </text>
            </g>
          )
        })}

        {steps.map((step) => {
          const fromIndex = laneIndex.get(step.relationship.from)
          const toIndex = laneIndex.get(step.relationship.to)
          if (fromIndex === undefined || toIndex === undefined) return null

          const y = PAD_Y + HEADER_HEIGHT + (step.order - 0.5) * STEP_HEIGHT
          const x1 = laneCenter(fromIndex)
          const x2 = laneCenter(toIndex)
          const color = PACKET_COLORS[step.kind]
          const forward = x2 >= x1
          const arrowX1 = forward ? x1 + 8 : x1 - 8
          const arrowX2 = forward ? x2 - 10 : x2 + 10
          const labelX = (arrowX1 + arrowX2) / 2
          const pathD =
            fromIndex === toIndex
              ? `M ${x1} ${y} l 28 -22 l 0 44 l -28 -22`
              : `M ${arrowX1} ${y} L ${arrowX2} ${y}`

          return (
            <g
              key={`${step.relationship.from}-${step.relationship.to}-${step.order}`}
              style={{ color }}
            >
              <circle
                cx={PAD_X + STEP_NUM_WIDTH / 2}
                cy={y}
                r={13}
                fill="#0f172a"
                stroke={color}
                strokeWidth={2}
              />
              <text
                x={PAD_X + STEP_NUM_WIDTH / 2}
                y={y + 4}
                textAnchor="middle"
                className="fill-slate-200 text-[10px] font-semibold"
              >
                {step.order}
              </text>
              <path
                d={pathD}
                fill="none"
                stroke={color}
                strokeWidth={2}
                markerEnd={fromIndex === toIndex ? undefined : 'url(#dir-arrow)'}
              />
              <text
                x={labelX}
                y={y - 10}
                textAnchor="middle"
                className="fill-slate-300 text-[10px]"
              >
                {truncate(step.relationship.label, 36)}
              </text>
            </g>
          )
        })}
      </svg>

      <FlowLegend />
    </div>
  )
}

function FlowLegend() {
  const items = [
    ['request', 'Request'],
    ['response', 'Response'],
    ['data', 'Data'],
    ['warning', 'Warning'],
  ] as const

  return (
    <div className="sticky bottom-0 start-0 p-4">
      <div className="inline-flex flex-wrap gap-3 rounded-xl border border-white/10 bg-black/50 px-3 py-2 text-[10px] text-white/75 backdrop-blur-md">
        {items.map(([type, label]) => (
          <span key={type} className="inline-flex items-center gap-1.5">
            <span
              className="size-2 rounded-full"
              style={{ backgroundColor: PACKET_COLORS[type] }}
              aria-hidden
            />
            {label}
          </span>
        ))}
      </div>
    </div>
  )
}

function truncate(value: string, max: number) {
  return value.length > max ? `${value.slice(0, max - 1)}…` : value
}