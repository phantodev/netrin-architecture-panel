import { createFileRoute } from '@tanstack/react-router'
import { lazy, Suspense } from 'react'

import { DiagramsPageSkeleton } from '#/features/diagrams/DiagramsPageSkeleton'

const DiagramDetailPage = lazy(() =>
  import('#/features/diagrams/DiagramDetailPage').then((mod) => ({
    default: mod.DiagramDetailPage,
  })),
)

export const Route = createFileRoute('/diagrams/$diagramId')({
  ssr: false,
  component: DiagramDetailRoute,
  pendingComponent: DiagramsPageSkeleton,
})

function DiagramDetailRoute() {
  return (
    <Suspense fallback={<DiagramsPageSkeleton />}>
      <DiagramDetailPage />
    </Suspense>
  )
}