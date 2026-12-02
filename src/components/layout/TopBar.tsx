import {
  Bell,
  CircleHelp,
  Download,
  Search,
  Share2,
} from 'lucide-react'

import { WorkspaceBrand } from '#/components/layout/Sidebar'

export function TopBar() {
  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-netrin-border bg-netrin-bg px-4">
      <WorkspaceBrand />

      <div className="flex items-center gap-1">
        <TopBarButton className="min-w-[7.5rem] justify-between text-netrin-muted">
          <span className="flex items-center gap-2">
            <Search className="size-4" />
            Search
          </span>
          <kbd className="rounded border border-netrin-border bg-netrin-surface px-1.5 py-0.5 text-[10px] text-netrin-muted">
            Ctrl+K
          </kbd>
        </TopBarButton>

        <IconButton label="Notificações">
          <Bell className="size-4" />
          <span className="absolute -right-0.5 -top-0.5 flex size-4 items-center justify-center rounded-full bg-netrin-surface-elevated text-[9px] text-netrin-muted">
            0
          </span>
        </IconButton>

        <IconButton label="Ajuda">
          <CircleHelp className="size-4" />
        </IconButton>

        <button
          type="button"
          className="ml-1 flex size-8 items-center justify-center rounded-full bg-emerald-500/90 text-xs font-semibold text-white"
          aria-label="Perfil: Carlos Burko"
        >
          CB
        </button>

        <div className="mx-2 h-6 w-px bg-netrin-border" />

        <TopBarButton>
          <Share2 className="size-4" />
          <span>Share</span>
        </TopBarButton>

        <IconButton label="Exportar">
          <Download className="size-4" />
        </IconButton>
      </div>
    </header>
  )
}

function TopBarButton({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <button
      type="button"
      className={`flex h-9 items-center gap-2 rounded-lg px-3 text-sm transition-colors hover:bg-netrin-surface ${className}`}
    >
      {children}
    </button>
  )
}

function IconButton({
  children,
  label,
}: {
  children: React.ReactNode
  label: string
}) {
  return (
    <button
      type="button"
      aria-label={label}
      className="relative flex size-9 items-center justify-center rounded-lg text-netrin-muted transition-colors hover:bg-netrin-surface hover:text-white"
    >
      {children}
    </button>
  )
}