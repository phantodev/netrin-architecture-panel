import type { NetrinDiagramElement } from '#/features/diagrams/schema/netrin-diagram.types'
import type { IsometricIconId } from '#/features/icons/types'

export function resolveElementIconId(element: NetrinDiagramElement): IsometricIconId {
  const haystack = `${element.id} ${element.name} ${element.description ?? ''} ${element.technology ?? ''}`.toLowerCase()

  if (haystack.includes('rabbit') || haystack.includes('kafka') || haystack.includes('fila')) {
    return 'queue'
  }
  if (haystack.includes('redis')) return 'redis'
  if (haystack.includes('vector') || haystack.includes('pgvector')) return 'vector-database'
  if (haystack.includes('mongo') || haystack.includes('postgres') || haystack.includes('persist')) {
    return 'database'
  }
  if (haystack.includes('openai') || haystack.includes('llm') || haystack.includes('qwen')) {
    return 'llm'
  }
  if (haystack.includes('langfuse') || haystack.includes('mcp')) return 'mcp-server'
  if (haystack.includes('agent') || haystack.includes('mastra') || haystack.includes('worker')) {
    return 'ai-agent'
  }
  if (haystack.includes('gateway')) return 'api-gateway'
  if (haystack.includes('api') || haystack.includes('nestjs')) return 'api-gateway'
  if (haystack.includes('frontend') || haystack.includes('react') || haystack.includes('next')) {
    return 'frontend'
  }
  if (haystack.includes('batch')) return 'cloud'
  if (haystack.includes('load') || haystack.includes('balancer')) return 'load-balancer'
  if (haystack.includes('firewall') || haystack.includes('waf')) return 'firewall'
  if (haystack.includes('container') || haystack.includes('docker')) return 'container'
  if (haystack.includes('storage') || haystack.includes('s3')) return 'storage'

  if (element.category === 'person') return 'user'
  if (element.category === 'external') return 'cloud'
  if (element.category === 'store') return 'database'
  if (element.category === 'system') return 'server'

  return 'server'
}