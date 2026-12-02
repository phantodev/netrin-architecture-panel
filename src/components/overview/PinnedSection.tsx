import { Link } from '@tanstack/react-router'
import { ChevronDown, Layers3, Pin, Shuffle } from 'lucide-react'

export function PinnedSection() {
  return (
    <section className="px-8 py-8">
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 text-sm font-medium text-white">
          <Pin className="size-4 text-netrin-muted" />
          Pinned
        </div>
        <button
          type="button"
          className="flex h-8 items-center gap-2 rounded-lg border border-netrin-border bg-netrin-surface px-3 text-xs text-netrin-muted hover:border-primary-600 hover:text-white"
        >
          All domains
          <ChevronDown className="size-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <PinnedEmptyCard />
        <PinnedLinkCard
          label="View all diagrams"
          icon={Layers3}
        />
        <PinnedLinkCard
          label="View all flows"
          icon={Shuffle}
        />
      </div>
    </section>
  )
}

function PinnedEmptyCard() {
  return (
    <SurfaceCard className="flex min-h-[220px] flex-col items-center justify-center gap-3 p-6 text-center">
      <div className="flex size-14 items-center justify-center rounded-full border border-dashed border-netrin-border bg-netrin-bg">
        <Pin className="size-5 text-netrin-muted" />
      </div>
      <p className="text-sm text-netrin-muted">Nothing pinned yet</p>
      <p className="max-w-[220px] text-xs text-primary-300/80">
        Pin diagrams or domains to keep them on your overview.
      </p>
    </SurfaceCard>
  )
}

function PinnedLinkCard({
  label,
  icon: Icon,
}: {
  label: string
  icon: typeof Layers3
}) {
  return (
    <SurfaceCard className="flex min-h-[220px] items-center justify-center p-6">
      <Link
        to={label === 'View all diagrams' ? '/diagrams' : '#'}
        className="flex items-center gap-2 rounded-lg border border-netrin-border bg-netrin-bg px-4 py-2 text-sm text-white transition-colors hover:border-primary-500 hover:bg-primary-900/40"
      >
        <Icon className="size-4 text-primary-300" />
        {label}
      </Link>
    </SurfaceCard>
  )
}

function SurfaceCard({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={`rounded-xl border border-netrin-border bg-netrin-surface ${className ?? ''}`}
    >
      {children}
    </div>
  )
}