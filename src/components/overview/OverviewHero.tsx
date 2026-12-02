import { BookOpen, Download, Plus } from 'lucide-react'

const quickActions = [
  {
    title: 'Create a diagram',
    description: 'Model services, systems and boundaries.',
    icon: Plus,
  },
  {
    title: 'Import model',
    description: 'Bring existing C4 or architecture assets.',
    icon: Download,
  },
  {
    title: 'Best practices',
    description: 'Guidelines for documenting Netrin architecture.',
    icon: BookOpen,
  },
] as const

export function OverviewHero() {
  return (
    <section className="border-b border-netrin-border px-8 pb-10 pt-12 text-center">
      <h1 className="text-2xl font-semibold tracking-tight text-white">
        Hey Carlos, welcome to Netrin Architecture!
      </h1>
      <p className="mt-2 text-sm text-netrin-muted">
        Model and visualize the software architecture of Netrin
      </p>

      <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-4 md:grid-cols-3">
        {quickActions.map((action) => {
          const Icon = action.icon
          return (
            <button
              key={action.title}
              type="button"
              className="group flex flex-col items-center rounded-xl border border-netrin-border bg-netrin-surface px-6 py-8 text-left transition-colors hover:border-primary-600 hover:bg-netrin-surface-elevated md:items-center md:text-center"
            >
              <div className="mb-4 flex size-11 items-center justify-center rounded-lg border border-netrin-border bg-netrin-bg text-netrin-muted transition-colors group-hover:border-primary-500 group-hover:text-primary-200">
                <Icon className="size-5" strokeWidth={1.75} />
              </div>
              <p className="text-sm font-medium text-white">{action.title}</p>
              <p className="mt-1 text-xs text-netrin-muted">{action.description}</p>
            </button>
          )
        })}
      </div>
    </section>
  )
}