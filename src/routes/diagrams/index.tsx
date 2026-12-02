import { createFileRoute } from '@tanstack/react-router'
import { lazy, Suspense } from 'react'

import { DiagramsPageSkeleton } from '#/features/diagrams/DiagramsPageSkeleton'

const DiagramsPage = lazy(() =>
  import('#/features/diagrams/DiagramsPage').then((mod) => ({
    default: mod.DiagramsPage,
  })),
)

export const Route = createFileRoute('/diagrams/')({
  ssr: false,
  component: DiagramsIndexRoute,
  pendingComponent: DiagramsPageSkeleton,
})

function DiagramsIndexRoute() {
  return (
    <Suspense fallback={<DiagramsPageSkeleton />}>
      <DiagramsPage />
    </Suspense>
  )
}