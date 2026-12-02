import {
  STANDARD_ANCHOR_POINT,
  STANDARD_ICON_DIMENSIONS,
  STANDARD_PLATFORM_CONNECTIONS,
  type IsometricIconDefinition,
  type IsometricIconId,
} from '#/features/icons/types'

const base = (path: string) => `/icons/isometric/${path}`

const definitions: readonly IsometricIconDefinition[] = [
  {
    id: 'server',
    name: 'Server',
    description: 'Physical or virtual compute node hosting workloads.',
    category: 'infrastructure',
    src: base('infrastructure/server.svg'),
    color: '#8B5CF6',
    keywords: ['compute', 'host', 'rack', 'vm', 'bare-metal'],
    dimensions: STANDARD_ICON_DIMENSIONS,
    anchorPoint: STANDARD_ANCHOR_POINT,
    connectionPoints: STANDARD_PLATFORM_CONNECTIONS,
  },
  {
    id: 'container',
    name: 'Container',
    description: 'Isolated runtime unit packaged with its dependencies.',
    category: 'infrastructure',
    src: base('infrastructure/container.svg'),
    color: '#3B82F6',
    keywords: ['docker', 'pod', 'kubernetes', 'oci', 'runtime'],
    dimensions: STANDARD_ICON_DIMENSIONS,
    anchorPoint: STANDARD_ANCHOR_POINT,
    connectionPoints: STANDARD_PLATFORM_CONNECTIONS,
  },
  {
    id: 'cloud',
    name: 'Cloud',
    description: 'Managed cloud service or hyperscaler region.',
    category: 'infrastructure',
    src: base('infrastructure/cloud.svg'),
    color: '#60A5FA',
    keywords: ['saas', 'iaas', 'paas', 'region', 'provider'],
    dimensions: STANDARD_ICON_DIMENSIONS,
    anchorPoint: STANDARD_ANCHOR_POINT,
    connectionPoints: STANDARD_PLATFORM_CONNECTIONS,
  },
  {
    id: 'storage',
    name: 'Storage',
    description: 'Object or block storage tier for durable data.',
    category: 'infrastructure',
    src: base('infrastructure/storage.svg'),
    color: '#EAB308',
    keywords: ['s3', 'blob', 'disk', 'bucket', 'volume'],
    dimensions: STANDARD_ICON_DIMENSIONS,
    anchorPoint: STANDARD_ANCHOR_POINT,
    connectionPoints: STANDARD_PLATFORM_CONNECTIONS,
  },
  {
    id: 'database',
    name: 'Database',
    description: 'Relational or document datastore with structured schemas.',
    category: 'database',
    src: base('database/database.svg'),
    color: '#10B981',
    keywords: ['sql', 'postgres', 'mysql', 'rdbms', 'oltp'],
    dimensions: STANDARD_ICON_DIMENSIONS,
    anchorPoint: STANDARD_ANCHOR_POINT,
    connectionPoints: STANDARD_PLATFORM_CONNECTIONS,
  },
  {
    id: 'redis',
    name: 'Redis',
    description: 'In-memory cache and key-value data structure store.',
    category: 'database',
    src: base('database/redis.svg'),
    color: '#EF4444',
    keywords: ['cache', 'memory', 'key-value', 'session'],
    dimensions: STANDARD_ICON_DIMENSIONS,
    anchorPoint: STANDARD_ANCHOR_POINT,
    connectionPoints: STANDARD_PLATFORM_CONNECTIONS,
  },
  {
    id: 'vector-database',
    name: 'Vector Database',
    description: 'Embedding index optimized for similarity search.',
    category: 'database',
    src: base('database/vector-database.svg'),
    color: '#2DD4BF',
    keywords: ['embeddings', 'pinecone', 'pgvector', 'similarity', 'rag'],
    dimensions: STANDARD_ICON_DIMENSIONS,
    anchorPoint: STANDARD_ANCHOR_POINT,
    connectionPoints: STANDARD_PLATFORM_CONNECTIONS,
  },
  {
    id: 'api-gateway',
    name: 'API Gateway',
    description: 'Edge entry point routing and securing API traffic.',
    category: 'networking',
    src: base('networking/api-gateway.svg'),
    color: '#818CF8',
    keywords: ['rest', 'graphql', 'ingress', 'edge', 'routing'],
    dimensions: STANDARD_ICON_DIMENSIONS,
    anchorPoint: STANDARD_ANCHOR_POINT,
    connectionPoints: STANDARD_PLATFORM_CONNECTIONS,
  },
  {
    id: 'load-balancer',
    name: 'Load Balancer',
    description: 'Traffic distributor across healthy backend instances.',
    category: 'networking',
    src: base('networking/load-balancer.svg'),
    color: '#A78BFA',
    keywords: ['lb', 'nginx', 'haproxy', 'traffic', 'scale'],
    dimensions: STANDARD_ICON_DIMENSIONS,
    anchorPoint: STANDARD_ANCHOR_POINT,
    connectionPoints: STANDARD_PLATFORM_CONNECTIONS,
  },
  {
    id: 'firewall',
    name: 'Firewall',
    description: 'Policy enforcement boundary for network flows.',
    category: 'networking',
    src: base('networking/firewall.svg'),
    color: '#F87171',
    keywords: ['waf', 'security', 'acl', 'rules', 'perimeter'],
    dimensions: STANDARD_ICON_DIMENSIONS,
    anchorPoint: STANDARD_ANCHOR_POINT,
    connectionPoints: STANDARD_PLATFORM_CONNECTIONS,
  },
  {
    id: 'queue',
    name: 'Queue',
    description: 'Asynchronous message buffer between producers and consumers.',
    category: 'networking',
    src: base('networking/queue.svg'),
    color: '#FB923C',
    keywords: ['mq', 'kafka', 'rabbitmq', 'events', 'async'],
    dimensions: STANDARD_ICON_DIMENSIONS,
    anchorPoint: STANDARD_ANCHOR_POINT,
    connectionPoints: STANDARD_PLATFORM_CONNECTIONS,
  },
  {
    id: 'ai-agent',
    name: 'AI Agent',
    description: 'Autonomous agent orchestrating tools and reasoning loops.',
    category: 'artificial-intelligence',
    src: base('artificial-intelligence/ai-agent.svg'),
    color: '#F59E0B',
    keywords: ['agent', 'autonomous', 'tools', 'copilot', 'orchestration'],
    dimensions: STANDARD_ICON_DIMENSIONS,
    anchorPoint: STANDARD_ANCHOR_POINT,
    connectionPoints: STANDARD_PLATFORM_CONNECTIONS,
  },
  {
    id: 'llm',
    name: 'LLM',
    description: 'Large language model inference endpoint.',
    category: 'artificial-intelligence',
    src: base('artificial-intelligence/llm.svg'),
    color: '#E879F9',
    keywords: ['gpt', 'model', 'inference', 'transformer', 'chat'],
    dimensions: STANDARD_ICON_DIMENSIONS,
    anchorPoint: STANDARD_ANCHOR_POINT,
    connectionPoints: STANDARD_PLATFORM_CONNECTIONS,
  },
  {
    id: 'mcp-server',
    name: 'MCP Server',
    description: 'Model Context Protocol server exposing tools to clients.',
    category: 'artificial-intelligence',
    src: base('artificial-intelligence/mcp-server.svg'),
    color: '#C084FC',
    keywords: ['mcp', 'protocol', 'tools', 'context', 'integration'],
    dimensions: STANDARD_ICON_DIMENSIONS,
    anchorPoint: STANDARD_ANCHOR_POINT,
    connectionPoints: STANDARD_PLATFORM_CONNECTIONS,
  },
  {
    id: 'frontend',
    name: 'Frontend',
    description: 'Client-facing web or mobile application shell.',
    category: 'application',
    src: base('application/frontend.svg'),
    color: '#38BDF8',
    keywords: ['ui', 'spa', 'react', 'web', 'client'],
    dimensions: STANDARD_ICON_DIMENSIONS,
    anchorPoint: STANDARD_ANCHOR_POINT,
    connectionPoints: STANDARD_PLATFORM_CONNECTIONS,
  },
  {
    id: 'user',
    name: 'User',
    description: 'Human actor or persona interacting with the system.',
    category: 'application',
    src: base('application/user.svg'),
    color: '#94A3B8',
    keywords: ['person', 'actor', 'customer', 'admin', 'stakeholder'],
    dimensions: STANDARD_ICON_DIMENSIONS,
    anchorPoint: STANDARD_ANCHOR_POINT,
    connectionPoints: STANDARD_PLATFORM_CONNECTIONS,
  },
] as const

const byId = new Map<IsometricIconId, IsometricIconDefinition>(
  definitions.map((def) => [def.id, def]),
)

export const isometricIconCatalog: readonly IsometricIconDefinition[] = definitions

export function getIsometricIcon(id: IsometricIconId): IsometricIconDefinition {
  const icon = byId.get(id)
  if (!icon) {
    throw new Error(`Unknown isometric icon id: ${id}`)
  }
  return icon
}

export function tryGetIsometricIcon(
  id: string,
): IsometricIconDefinition | undefined {
  return byId.get(id as IsometricIconId)
}

export function listIconsByCategory(
  category: IsometricIconDefinition['category'],
): readonly IsometricIconDefinition[] {
  return definitions.filter((def) => def.category === category)
}

export function searchIsometricIcons(query: string): readonly IsometricIconDefinition[] {
  const normalized = query.trim().toLowerCase()
  if (!normalized) return definitions

  return definitions.filter((def) => {
    const haystack = [
      def.id,
      def.name,
      def.description,
      def.category,
      ...def.keywords,
    ]
      .join(' ')
      .toLowerCase()
    return haystack.includes(normalized)
  })
}