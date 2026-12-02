import type { Selection } from '@heroui/react'
import { Label, ListBox, Select } from '@heroui/react'
import { useState } from 'react'

const domainOptions = [
  { id: 'nucleus', label: 'Nucleus' },
  { id: 'safepartner', label: 'Safepartner' },
  { id: 'onboard-flow', label: 'OnboardFlow' },
] as const

export function DomainFilterSelect() {
  const [selected, setSelected] = useState<Selection>(new Set(['nucleus']))

  return (
    <Select
      aria-label="Filter by domain"
      className="w-full min-w-[11rem] max-w-[13.5rem]"
      selectedKeys={selected}
      onSelectionChange={setSelected}
      variant="secondary"
    >
      <Label className="sr-only">Domain</Label>
      <Select.Trigger>
        <Select.Value />
        <Select.Indicator />
      </Select.Trigger>
      <Select.Popover>
        <ListBox>
          {domainOptions.map((domain) => (
            <ListBox.Item key={domain.id} id={domain.id} textValue={domain.label}>
              {domain.label}
              <ListBox.ItemIndicator />
            </ListBox.Item>
          ))}
        </ListBox>
      </Select.Popover>
    </Select>
  )
}