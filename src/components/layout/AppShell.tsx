import { useRouterState } from '@tanstack/react-router'

import { Sidebar } from '#/components/layout/Sidebar'
import { TopBar } from '#/components/layout/TopBar'

function isDiagramDetailPath(pathname: string) {
  return /^\/diagrams\/[^/]+$/.test(pathname)
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname })
  const isDiagramDetail = isDiagramDetailPath(pathname)

  return (
    <div className="flex h-screen min-h-screen flex-col overflow-hidden bg-background">
      <TopBar />
      <div className="flex min-h-0 flex-1">
        <Sidebar />
        <main
          className={[
            'min-h-0 flex-1 bg-background',
            isDiagramDetail ? 'overflow-hidden' : 'overflow-y-auto',
          ].join(' ')}
        >
          {children}
        </main>
      </div>
    </div>
  )
}