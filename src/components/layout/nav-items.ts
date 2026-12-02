import type { LucideIcon } from 'lucide-react'
import { GitBranch, Home, Layers3, Scale } from 'lucide-react'

export type NavItem = {
  id: string
  label: string
  icon: LucideIcon
  to?: string
}

export const mainNavItems: NavItem[] = [
  { id: 'overview', label: 'Overview', icon: Home, to: '/' },
  { id: 'diagrams', label: 'Diagrams', icon: Layers3, to: '/diagrams' },
  { id: 'decision-records', label: 'Decision records', icon: Scale, to: '/decision-records' },
  { id: 'icon-gallery', label: 'Icon gallery', icon: GitBranch, to: '/icon-gallery' },
]