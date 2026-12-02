import { useMemo } from 'react'

import { getIsometricIcon } from '#/features/icons/icon-registry'
import {
  ICON_VIEWBOX_SIZE,
  type IconStatus,
  type IsometricIconId,
  type NormalizedPoint,
} from '#/features/icons/types'

export type IsometricIconProps = {
  iconId: IsometricIconId
  size?: number
  className?: string
  selected?: boolean
  disabled?: boolean
  status?: IconStatus
  onClick?: () => void
  showAnchorPoint?: boolean
  showConnectionPoints?: boolean
}

const STATUS_RING: Record<Exclude<IconStatus, 'idle'>, string> = {
  running: 'ring-sky-400/70 shadow-[0_0_14px_rgba(56,189,248,0.55)]',
  success: 'ring-emerald-400/80 shadow-[0_0_12px_rgba(52,211,153,0.5)]',
  warning: 'ring-amber-400/80 shadow-[0_0_12px_rgba(251,191,36,0.5)]',
  error: 'ring-red-400/85 shadow-[0_0_14px_rgba(248,113,113,0.55)]',
}

const STATUS_BADGE: Record<Exclude<IconStatus, 'idle'>, string> = {
  running: 'bg-sky-400',
  success: 'bg-emerald-400',
  warning: 'bg-amber-400',
  error: 'bg-red-400',
}

function toPx(point: NormalizedPoint, size: number) {
  return {
    left: `${point.x * size}px`,
    top: `${point.y * size}px`,
  }
}

export function IsometricIcon({
  iconId,
  size = 64,
  className = '',
  selected = false,
  disabled = false,
  status = 'idle',
  onClick,
  showAnchorPoint = false,
  showConnectionPoints = false,
}: IsometricIconProps) {
  const definition = useMemo(() => getIsometricIcon(iconId), [iconId])

  const isInteractive = Boolean(onClick) && !disabled
  const statusRing = status !== 'idle' ? STATUS_RING[status] : ''
  const selectedRing = selected ? 'ring-2 ring-primary-400 ring-offset-2 ring-offset-transparent' : ''

  const wrapperClass = [
    'relative inline-flex shrink-0 items-center justify-center rounded-lg',
    statusRing,
    selectedRing,
    disabled ? 'cursor-not-allowed opacity-45' : isInteractive ? 'cursor-pointer' : '',
    status === 'running' ? 'animate-pulse' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const pointSize = Math.max(4, Math.round(size * 0.06))

  const sharedProps = {
    className: wrapperClass,
    style: { width: size, height: size } as const,
    'aria-label': definition.name,
    'data-icon-id': definition.id,
    'data-status': status,
  }

  const content = (
    <>
      <img
        src={definition.src}
        alt=""
        width={size}
        height={size}
        draggable={false}
        className="pointer-events-none block h-full w-full select-none object-contain"
      />

      {status !== 'idle' ? (
        <span
          className={[
            'absolute end-0 top-0 block translate-x-1/4 -translate-y-1/4 rounded-full ring-2 ring-background',
            STATUS_BADGE[status],
          ].join(' ')}
          style={{ width: pointSize, height: pointSize }}
          aria-hidden
        />
      ) : null}

      {showAnchorPoint ? (
        <span
          className="pointer-events-none absolute z-10 block -translate-x-1/2 -translate-y-1/2 rounded-full bg-fuchsia-400 ring-2 ring-background"
          style={{
            ...toPx(definition.anchorPoint, size),
            width: pointSize,
            height: pointSize,
          }}
          title="Anchor"
          aria-hidden
        />
      ) : null}

      {showConnectionPoints
        ? (Object.entries(definition.connectionPoints) as [string, NormalizedPoint][]).map(
            ([direction, point]) => (
              <span
                key={direction}
                className="pointer-events-none absolute z-10 block -translate-x-1/2 -translate-y-1/2 rounded-sm bg-cyan-400/90 ring-1 ring-background"
                style={{
                  ...toPx(point, size),
                  width: pointSize - 1,
                  height: pointSize - 1,
                }}
                title={direction}
                aria-hidden
              />
            ),
          )
        : null}

      {showAnchorPoint || showConnectionPoints ? (
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox={`0 0 ${ICON_VIEWBOX_SIZE} ${ICON_VIEWBOX_SIZE}`}
          aria-hidden
        >
          {showConnectionPoints ? (
            <g stroke="currentColor" className="text-sky-400/50" strokeWidth="0.75" fill="none">
              {Object.values(definition.connectionPoints).map((point, index) => (
                <line
                  key={index}
                  x1={definition.anchorPoint.x * ICON_VIEWBOX_SIZE}
                  y1={definition.anchorPoint.y * ICON_VIEWBOX_SIZE}
                  x2={point.x * ICON_VIEWBOX_SIZE}
                  y2={point.y * ICON_VIEWBOX_SIZE}
                  strokeDasharray="2 2"
                />
              ))}
            </g>
          ) : null}
        </svg>
      ) : null}
    </>
  )

  if (onClick) {
    return (
      <button
        type="button"
        {...sharedProps}
        onClick={disabled ? undefined : onClick}
        disabled={disabled}
        aria-pressed={selected}
      >
        {content}
      </button>
    )
  }

  return (
    <span {...sharedProps} aria-hidden={false} role="img">
      {content}
    </span>
  )
}