import type { DiagramElementCategory } from '#/features/diagrams/schema/netrin-diagram.types'

export const categoryCardStyles: Record<
  DiagramElementCategory,
  { card: string; badge: string; icon: string }
> = {
  app: {
    card: 'border-sky-500/35 bg-sky-950/75 shadow-[0_0_24px_rgba(14,116,224,0.08)]',
    badge: 'text-sky-300',
    icon: 'text-sky-400',
  },
  store: {
    card: 'border-amber-500/35 bg-amber-950/60 shadow-[0_0_24px_rgba(245,158,11,0.06)]',
    badge: 'text-amber-300',
    icon: 'text-amber-400',
  },
  external: {
    card: 'border-emerald-500/35 bg-emerald-950/55 shadow-[0_0_24px_rgba(16,185,129,0.06)]',
    badge: 'text-emerald-300',
    icon: 'text-emerald-400',
  },
  person: {
    card: 'border-pink-500/35 bg-pink-950/55',
    badge: 'text-pink-300',
    icon: 'text-pink-400',
  },
  system: {
    card: 'border-violet-500/35 bg-violet-950/55',
    badge: 'text-violet-300',
    icon: 'text-violet-400',
  },
}