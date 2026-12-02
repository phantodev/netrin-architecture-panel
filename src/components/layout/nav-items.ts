import type { LucideIcon } from 'lucide-react'
import {
  Boxes,
  Clock,
  FilePenLine,
  GitBranch,
  Home,
  Layers3,
  Link2,
  ListTree,
  Network,
  Scale,
  Shuffle,
  Users,
} from 'lucide-react'

export type NavItem = {
  id: string
  label: string
  icon: LucideIcon
  to?: string
}

export const mainNavItems: NavItem[] = [
  { id: 'overview', label: 'Overview', icon: Home, to: '/' },
  { id: 'diagrams', label: 'Diagrams', icon: Layers3, to: '/diagrams' },
  { id: 'model-objects', label: 'Model objects', icon: ListTree },
  { id: 'model-viewer', label: 'Model viewer', icon: Boxes },
  { id: 'model-connections', label: 'Model connections', icon: Link2 },
  { id: 'flows', label: 'Flows', icon: Shuffle },
  { id: 'dependencies', label: 'Dependencies', icon: Network },
  { id: 'drafts', label: 'Drafts', icon: FilePenLine },
  { id: 'decision-records', label: 'Decision records', icon: Scale },
  { id: 'ownership-teams', label: 'Ownership teams', icon: Users },
  { id: 'icon-gallery', label: 'Icon gallery', icon: GitBranch, to: '/icon-gallery' },
  { id: 'history', label: 'History', icon: Clock },
]