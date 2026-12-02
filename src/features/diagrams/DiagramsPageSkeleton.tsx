export function DiagramsPageSkeleton() {
  return (
    <div className="flex flex-col gap-6 px-8 py-6 animate-pulse">
      <div className="space-y-2 border-b border-netrin-border pb-6">
        <div className="h-4 w-24 rounded bg-netrin-surface-elevated" />
        <div className="h-8 w-40 rounded bg-netrin-surface-elevated" />
        <div className="h-4 w-56 rounded bg-netrin-surface" />
      </div>
      <div className="flex gap-3">
        <div className="h-10 w-full max-w-md rounded-lg bg-netrin-surface" />
        <div className="h-10 w-32 rounded-lg bg-netrin-surface" />
        <div className="h-10 w-32 rounded-lg bg-netrin-surface" />
      </div>
      <div className="h-[420px] rounded-xl border border-netrin-border bg-netrin-surface/60" />
    </div>
  )
}