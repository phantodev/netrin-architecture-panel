import { Outlet, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/diagrams')({
  component: DiagramsLayout,
})

function DiagramsLayout() {
  return <Outlet />
}