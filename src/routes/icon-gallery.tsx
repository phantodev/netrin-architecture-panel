import { createFileRoute } from '@tanstack/react-router'

import { IconGalleryPage } from '#/features/icons/IconGalleryPage'

export const Route = createFileRoute('/icon-gallery')({
  component: IconGalleryPage,
})