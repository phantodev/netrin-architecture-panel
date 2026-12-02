import { Link, useRouterState } from '@tanstack/react-router'
import { ChevronDown } from 'lucide-react'

import { mainNavItems } from '#/components/layout/nav-items'

function isNavActive(pathname: string, to?: string) {
  if (!to) return false
  if (to === '/') return pathname === '/'
  return pathname === to || pathname.startsWith(`${to}/`)
}

export function Sidebar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname })

  return (
    <aside className="flex h-full w-[240px] shrink-0 flex-col border-r border-netrin-border bg-background">
      <nav className="flex flex-1 flex-col gap-0.5 overflow-y-auto p-3 pt-4">
        {mainNavItems.map((item) => {
          const Icon = item.icon
          const isActive = isNavActive(pathname, item.to)

          if (!item.to) {
            return (
              <button
                key={item.id}
                type="button"
                disabled
                className="flex w-full cursor-not-allowed items-center gap-3 rounded-lg px-3 py-2 text-left text-sm text-netrin-muted/60"
              >
                <Icon className="size-4 shrink-0 opacity-70" strokeWidth={1.75} />
                <span className="truncate">{item.label}</span>
              </button>
            )
          }

          return (
            <Link
              key={item.id}
              to={item.to}
              className={[
                'flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors',
                isActive
                  ? 'bg-netrin-surface-elevated text-white'
                  : 'text-netrin-muted hover:bg-netrin-surface hover:text-white',
              ].join(' ')}
            >
              <Icon className="size-4 shrink-0 opacity-90" strokeWidth={1.75} />
              <span className="truncate">{item.label}</span>
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}

export function WorkspaceBrand() {
  return (
    <Link to="/" className="flex items-center gap-2">
      <p
        className="flex size-7 shrink-0 items-center justify-center rounded-sm bg-primary-500 text-xs font-bold text-white"
        aria-hidden
      >
        N
      </p>
      <span className="flex items-center gap-1 text-sm font-medium text-white hover:text-primary-100">
        Netrin
        <ChevronDown className="size-4 text-netrin-muted" />
      </span>
    </Link>
  )
}