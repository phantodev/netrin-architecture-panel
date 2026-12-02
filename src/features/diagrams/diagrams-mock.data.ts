export type DiagramStatus = 'Published' | 'Draft' | 'In review'

export type DiagramRow = {
  id: string
  name: string
  description: string
  type: string
  domain: string
  status: DiagramStatus
  updatedAt: string
  owner: string
  thumbnail: 'violet' | 'cyan' | 'emerald' | 'amber'
}

export const diagramRowsMock: DiagramRow[] = [
  {
    id: 'dgm-001',
    name: 'Nucleus — Platform Context',
    description: 'C4 Level 1: Nucleus no ecossistema Netrin',
    type: 'C4 Context',
    domain: 'Nucleus',
    status: 'Published',
    updatedAt: '28 Nov 2025',
    owner: 'Carlos B.',
    thumbnail: 'violet',
  },
  {
    id: 'dgm-002',
    name: 'SafePartner Synapse — Containers',
    description: 'API, UI e integrações de parceiros',
    type: 'C4 Container',
    domain: 'SafePartner',
    status: 'Published',
    updatedAt: '25 Nov 2025',
    owner: 'Ana L.',
    thumbnail: 'cyan',
  },
  {
    id: 'dgm-003',
    name: 'IDV Flow — Runtime',
    description: 'Jornada de identidade e liveness',
    type: 'C4 Container',
    domain: 'Identity',
    status: 'In review',
    updatedAt: '22 Nov 2025',
    owner: 'Rafael M.',
    thumbnail: 'emerald',
  },
  {
    id: 'dgm-004',
    name: 'Background Check — Data Flow',
    description: 'Fontes, filas e consumidores',
    type: 'Flow',
    domain: 'Compliance',
    status: 'Published',
    updatedAt: '18 Nov 2025',
    owner: 'Marina S.',
    thumbnail: 'amber',
  },
  {
    id: 'dgm-005',
    name: 'Financial Analytics — Deployment',
    description: 'AKS, Redis e observabilidade',
    type: 'Deployment',
    domain: 'Nucleus',
    status: 'Draft',
    updatedAt: '14 Nov 2025',
    owner: 'Carlos B.',
    thumbnail: 'violet',
  },
  {
    id: 'dgm-006',
    name: 'Contracts API — Components',
    description: 'Módulos internos do serviço de contratos',
    type: 'C4 Component',
    domain: 'Platform',
    status: 'Published',
    updatedAt: '10 Nov 2025',
    owner: 'Paulo T.',
    thumbnail: 'cyan',
  },
  {
    id: 'dgm-007',
    name: 'Safe GPT — Agent Mesh',
    description: 'Agentes, tools e gateway',
    type: 'C4 Container',
    domain: 'SafePartner',
    status: 'Draft',
    updatedAt: '7 Nov 2025',
    owner: 'Ana L.',
    thumbnail: 'violet',
  },
  {
    id: 'dgm-008',
    name: 'Shared Services — Context',
    description: 'Auth, notificações e billing',
    type: 'C4 Context',
    domain: 'Platform',
    status: 'Published',
    updatedAt: '3 Nov 2025',
    owner: 'Marina S.',
    thumbnail: 'emerald',
  },
]

export const statusColorMap: Record<
  DiagramStatus,
  'success' | 'warning' | 'default'
> = {
  Published: 'success',
  'In review': 'warning',
  Draft: 'default',
}

export const thumbnailClassMap: Record<DiagramRow['thumbnail'], string> = {
  violet: 'from-primary-600 to-primary-800',
  cyan: 'from-sky-600 to-blue-800',
  emerald: 'from-emerald-600 to-teal-800',
  amber: 'from-amber-600 to-orange-800',
}