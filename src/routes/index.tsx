import { createFileRoute } from '@tanstack/react-router'

import { OverviewHero } from '#/components/overview/OverviewHero'
import { PinnedSection } from '#/components/overview/PinnedSection'

export const Route = createFileRoute('/')({
  component: OverviewPage,
})

function OverviewPage() {
  return (
    <>
      <OverviewHero />
      <PinnedSection />
    </>
  )
}