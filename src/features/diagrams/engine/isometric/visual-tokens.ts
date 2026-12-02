export const ISOMETRIC_COLORS = {
  background: '#0C1423',
  gridLine: '#243448',
  gridLineOpacity: 0.38,
  labelTitle: '#F8FAFC',
  labelSubtitle: '#94A3B8',
  connectionInactive: '#34445B',
  connectionActive: '#4E85B4',
  connectionError: '#F87171',
} as const

export const PACKET_COLORS = {
  request: '#4ADE80',
  response: '#A78BFA',
  data: '#38BDF8',
  error: '#F87171',
  warning: '#FBBF24',
} as const

export type PacketType = keyof typeof PACKET_COLORS