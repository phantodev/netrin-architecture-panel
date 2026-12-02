import { createFileRoute } from '@tanstack/react-router'

import { DecisionRecordsPage } from '#/features/decision-records/DecisionRecordsPage'

export const Route = createFileRoute('/decision-records')({
  component: DecisionRecordsPage,
})