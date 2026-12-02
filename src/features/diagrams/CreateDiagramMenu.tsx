import { Button, Description, Dropdown, Label } from '@heroui/react'
import { Image, Layers3, Plus } from 'lucide-react'
import { useState } from 'react'

import { DiagramImportDropzone } from '#/features/diagrams/DiagramImportDropzone'
import {
  diagramTypeOptions,
  getDiagramTypeById,
} from '#/features/diagrams/diagram-type-options'

type CreateStep = 'type' | 'import'

export function CreateDiagramMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const [step, setStep] = useState<CreateStep>('type')
  const [selectedTypeId, setSelectedTypeId] = useState('context')

  const selectedType =
    getDiagramTypeById(selectedTypeId) ?? diagramTypeOptions[0]

  const resetFlow = () => {
    setStep('type')
    setSelectedTypeId('context')
  }

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open)
    if (!open) resetFlow()
  }

  const goToImport = (typeId: string) => {
    setSelectedTypeId(typeId)
    setStep('import')
    setIsOpen(true)
  }

  return (
    <Dropdown isOpen={isOpen} onOpenChange={handleOpenChange}>
      <Dropdown.Trigger>
        <Button>
          <Plus className="size-4" />
          Create diagram
        </Button>
      </Dropdown.Trigger>
      <Dropdown.Popover className="w-[min(100vw-2rem,22.5rem)] overflow-hidden border border-netrin-border bg-overlay p-0 shadow-overlay">
        <div className="border-b border-netrin-border px-4 py-3">
          <div className="flex items-center gap-2 text-sm font-medium text-foreground">
            <Image className="size-4 text-muted" aria-hidden />
            New diagram
          </div>
        </div>

        {step === 'type' ? (
          <>
            <div className="px-4 pt-3 pb-1">
              <p className="text-xs text-muted">Diagram type</p>
            </div>

            <div
              className="flex flex-col gap-0.5 px-2 pb-3 pt-1"
              role="listbox"
              aria-label="Diagram type"
            >
              {diagramTypeOptions.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  role="option"
                  aria-selected={option.id === selectedTypeId}
                  className="flex w-full cursor-pointer items-start gap-3 rounded-lg px-3 py-2.5 text-start transition-colors hover:bg-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  onClick={() => goToImport(option.id)}
                >
                  <Layers3
                    className="mt-0.5 size-4 shrink-0 text-muted"
                    aria-hidden
                  />
                  <span className="flex min-w-0 flex-col gap-0.5">
                    <Label className="text-sm font-medium">{option.title}</Label>
                    <Description className="text-xs leading-snug text-muted">
                      {option.description}
                    </Description>
                  </span>
                </button>
              ))}
            </div>
          </>
        ) : (
          <DiagramImportDropzone
            diagramType={selectedType}
            onCancel={() => setStep('type')}
            onImported={() => setIsOpen(false)}
          />
        )}
      </Dropdown.Popover>
    </Dropdown>
  )
}