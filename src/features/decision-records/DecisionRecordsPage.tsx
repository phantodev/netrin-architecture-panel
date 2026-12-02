import { Scale } from 'lucide-react'

export function DecisionRecordsPage() {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-3 px-8 py-10">
      <div className="flex items-center gap-2 text-primary-200">
        <Scale className="size-5" strokeWidth={1.75} />
        <span className="text-xs font-medium uppercase tracking-widest">Architecture</span>
      </div>
      <h1 className="text-2xl font-semibold tracking-tight text-white">Decision records</h1>
      <p className="text-sm text-netrin-muted">
        ADRs e registros de decisão arquitetural. Esta área será expandida em uma próxima etapa.
      </p>
    </div>
  )
}