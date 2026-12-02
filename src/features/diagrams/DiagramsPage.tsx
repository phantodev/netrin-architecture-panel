import {
  Avatar,
  Button,
  Chip,
  Dropdown,
  Input,
  Label,
  Pagination,
  Table,
} from '@heroui/react'
import { Link } from '@tanstack/react-router'
import { Download, Layers3, MoreHorizontal, Search } from 'lucide-react'
import { useMemo, useState } from 'react'

import { CreateDiagramMenu } from '#/features/diagrams/CreateDiagramMenu'
import { DomainFilterSelect } from '#/features/diagrams/DomainFilterSelect'
import {
  diagramRowsMock,
  statusColorMap,
  thumbnailClassMap,
  type DiagramRow,
} from '#/features/diagrams/diagrams-mock.data'
import {
  getStoredDiagram,
  listStoredDiagrams,
} from '#/features/diagrams/store/diagrams-repository'

const ROWS_PER_PAGE = 5

const tableColumns = [
  { id: 'name', name: 'Diagram' },
  { id: 'type', name: 'Type' },
  { id: 'domain', name: 'Domain' },
  { id: 'status', name: 'Status' },
  { id: 'updatedAt', name: 'Last updated' },
  { id: 'owner', name: 'Owner' },
  { id: 'actions', name: '' },
] as const

function buildTableRows(): DiagramRow[] {
  const imported = listStoredDiagrams().map<DiagramRow>((item) => ({
    id: item.id,
    name: item.name,
    description: item.description,
    type: item.type,
    domain: item.domain,
    status: item.status,
    updatedAt: item.updatedAt,
    owner: item.owner,
    thumbnail: 'violet',
  }))

  const importedIds = new Set(imported.map((row) => row.id))
  const mocks = diagramRowsMock.filter((row) => !importedIds.has(row.id))

  return [...imported, ...mocks]
}

export function DiagramsPage() {
  const [page, setPage] = useState(1)
  const rows = buildTableRows()

  const totalPages = Math.ceil(rows.length / ROWS_PER_PAGE)
  const paginatedItems = useMemo(() => {
    const start = (page - 1) * ROWS_PER_PAGE
    return rows.slice(start, start + ROWS_PER_PAGE)
  }, [page, rows])

  const rangeStart = rows.length === 0 ? 0 : (page - 1) * ROWS_PER_PAGE + 1
  const rangeEnd = Math.min(page * ROWS_PER_PAGE, rows.length)

  return (
    <div className="flex flex-col gap-6 px-8 py-6">
      <header className="flex flex-col gap-4 border-b border-netrin-border pb-6 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-netrin-muted">
            <Layers3 className="size-4" />
            <span className="text-sm">Architecture</span>
          </div>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-white">
            Diagrams
          </h1>
          <p className="mt-1 text-sm text-netrin-muted">
            {rows.length} diagrams · importados + mock
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline">
            <Download className="size-4" />
            Import
          </Button>
          <CreateDiagramMenu />
        </div>
      </header>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative w-full max-w-md flex-1">
          <Search className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <Input
            aria-label="Search diagrams"
            className="w-full ps-9"
            placeholder="Search diagrams..."
            type="search"
            variant="secondary"
          />
        </div>
        <DomainFilterSelect />
      </div>

      <Table variant="secondary" className="rounded-xl border border-netrin-border">
        <Table.ScrollContainer>
          <Table.Content aria-label="Diagrams" className="min-w-[960px]">
            <Table.Header columns={[...tableColumns]}>
              {(column) => (
                <Table.Column
                  isRowHeader={column.id === 'name'}
                  className={column.id === 'actions' ? 'w-12' : undefined}
                >
                  {column.name}
                </Table.Column>
              )}
            </Table.Header>
            <Table.Body items={paginatedItems}>
              {(diagram) => (
                <Table.Row id={diagram.id}>
                  <Table.Cell>
                    <DiagramNameCell diagram={diagram} />
                  </Table.Cell>
                  <Table.Cell className="text-muted">{diagram.type}</Table.Cell>
                  <Table.Cell>
                    <Chip size="sm" variant="soft">
                      <Chip.Label>{diagram.domain}</Chip.Label>
                    </Chip>
                  </Table.Cell>
                  <Table.Cell>
                    <Chip
                      color={statusColorMap[diagram.status]}
                      size="sm"
                      variant="soft"
                    >
                      <Chip.Label>{diagram.status}</Chip.Label>
                    </Chip>
                  </Table.Cell>
                  <Table.Cell className="text-muted">{diagram.updatedAt}</Table.Cell>
                  <Table.Cell>
                    <OwnerCell name={diagram.owner} />
                  </Table.Cell>
                  <Table.Cell>
                    <RowActionsMenu diagramName={diagram.name} />
                  </Table.Cell>
                </Table.Row>
              )}
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
        <Table.Footer className="border-t border-netrin-border px-2 py-3">
          <Pagination size="sm">
            <Pagination.Summary>
              {rangeStart} to {rangeEnd} of {rows.length} diagrams
            </Pagination.Summary>
            <Pagination.Content>
              <Pagination.Item>
                <Pagination.Previous
                  isDisabled={page === 1}
                  onPress={() => setPage((p) => Math.max(1, p - 1))}
                >
                  <Pagination.PreviousIcon />
                  Prev
                </Pagination.Previous>
              </Pagination.Item>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <Pagination.Item key={p}>
                  <Pagination.Link isActive={p === page} onPress={() => setPage(p)}>
                    {p}
                  </Pagination.Link>
                </Pagination.Item>
              ))}
              <Pagination.Item>
                <Pagination.Next
                  isDisabled={page === totalPages}
                  onPress={() => setPage((p) => Math.min(totalPages, p + 1))}
                >
                  Next
                  <Pagination.NextIcon />
                </Pagination.Next>
              </Pagination.Item>
            </Pagination.Content>
          </Pagination>
        </Table.Footer>
      </Table>
    </div>
  )
}

function DiagramNameCell({ diagram }: { diagram: DiagramRow }) {
  const isImported = Boolean(getStoredDiagram(diagram.id))

  const content = (
    <>
      <span
        className={`mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-lg bg-linear-to-br ${thumbnailClassMap[diagram.thumbnail]} ring-1 ring-white/10`}
        aria-hidden
      >
        <Layers3 className="size-4 text-white/90" />
      </span>
      <span>
        <span className="block text-sm font-medium text-foreground group-hover:text-primary-200">
          {diagram.name}
        </span>
        <span className="mt-0.5 block text-xs text-muted">{diagram.description}</span>
      </span>
    </>
  )

  if (!isImported) {
    return (
      <span className="flex items-start gap-3 text-left opacity-90">{content}</span>
    )
  }

  return (
    <Link
      to="/diagrams/$diagramId"
      params={{ diagramId: diagram.id }}
      className="group flex items-start gap-3 text-left"
    >
      {content}
    </Link>
  )
}

function OwnerCell({ name }: { name: string }) {
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <div className="flex items-center gap-2">
      <Avatar size="sm">
        <Avatar.Fallback>{initials}</Avatar.Fallback>
      </Avatar>
      <span className="text-sm text-foreground">{name}</span>
    </div>
  )
}

function RowActionsMenu({ diagramName }: { diagramName: string }) {
  return (
    <Dropdown>
      <Dropdown.Trigger>
        <Button
          isIconOnly
          aria-label={`Actions for ${diagramName}`}
          size="sm"
          variant="ghost"
        >
          <MoreHorizontal className="size-4" />
        </Button>
      </Dropdown.Trigger>
      <Dropdown.Popover>
        <Dropdown.Menu>
          <Dropdown.Item id="open" textValue="Open">
            <Label>Open</Label>
          </Dropdown.Item>
          <Dropdown.Item id="duplicate" textValue="Duplicate">
            <Label>Duplicate</Label>
          </Dropdown.Item>
          <Dropdown.Item id="pin" textValue="Pin to overview">
            <Label>Pin to overview</Label>
          </Dropdown.Item>
          <Dropdown.Item id="delete" textValue="Delete" variant="danger">
            <Label>Delete</Label>
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
  )
}

