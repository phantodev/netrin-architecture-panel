import { Button, Chip, Description, Label, Surface } from '@heroui/react'
import { useNavigate } from '@tanstack/react-router'
import { FileUp, Upload } from 'lucide-react'
import { useId, useRef, useState } from 'react'

import type { DiagramTypeOption } from '#/features/diagrams/diagram-type-options'
import {
  DiagramImportError,
  parseNetrinDiagramFile,
} from '#/features/diagrams/lib/parse-diagram-file'
import { saveImportedDiagram } from '#/features/diagrams/store/diagrams-repository'

const acceptedExtensions = '.json'

function mapDiagramKind(optionId: string) {
  if (optionId === 'context') return 'context' as const
  if (optionId === 'app') return 'app' as const
  return 'component' as const
}

export function DiagramImportDropzone({
  diagramType,
  onCancel,
  onImported,
}: {
  diagramType: DiagramTypeOption
  onCancel: () => void
  onImported?: () => void
}) {
  const navigate = useNavigate()
  const inputId = useId()
  const inputRef = useRef<HTMLInputElement>(null)
  const [file, setFile] = useState<File | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isImporting, setIsImporting] = useState(false)

  const assignFile = (list: FileList | null) => {
    const next = list?.[0]
    if (next) {
      setFile(next)
      setError(null)
    }
  }

  const handleImport = async () => {
    if (!file) {
      setError('Selecione um arquivo para importar.')
      return
    }

    setIsImporting(true)
    setError(null)

    try {
      const content = await file.text()
      const model = parseNetrinDiagramFile(content, mapDiagramKind(diagramType.id))
      const stored = saveImportedDiagram(model)

      await navigate({
        to: '/diagrams/$diagramId',
        params: { diagramId: stored.index.id },
        replace: false,
      })
      onImported?.()
    } catch (importError) {
      const message =
        importError instanceof DiagramImportError
          ? importError.message
          : 'Não foi possível importar o diagrama.'
      setError(message)
    } finally {
      setIsImporting(false)
    }
  }

  return (
    <motionlessForm className="flex flex-col gap-4 p-4 pt-3">
      <div>
        <p className="text-xs text-muted">Import {diagramType.title.toLowerCase()}</p>
        <p className="mt-1 text-sm text-foreground">
          Use o JSON padrão Netrin/Context (ex.:{' '}
          <code className="text-primary-200">public/examples/pipeline-ia-context.diagram.json</code>).
        </p>
      </div>

      <Surface
        aria-labelledby={inputId}
        className={[
          'flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed px-4 py-8 text-center transition-colors',
          isDragging
            ? 'border-accent bg-accent/10'
            : 'border-netrin-border bg-default/20 hover:border-primary-400 hover:bg-default/40',
        ].join(' ')}
        onDragEnter={(event) => {
          event.preventDefault()
          setIsDragging(true)
        }}
        onDragLeave={(event) => {
          event.preventDefault()
          if (!event.currentTarget.contains(event.relatedTarget as Node)) {
            setIsDragging(false)
          }
        }}
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault()
          setIsDragging(false)
          assignFile(event.dataTransfer.files)
        }}
      >
        <Upload className="size-8 text-muted" aria-hidden />
        <Label id={inputId} className="text-sm font-medium text-foreground">
          Drop file here or browse
        </Label>
        <Description className="max-w-[16rem] text-xs leading-snug">
          Aceita {acceptedExtensions.replaceAll(',', ', ')}
        </Description>
        <Button
          size="sm"
          variant="secondary"
          className="mt-1"
          onPress={() => inputRef.current?.click()}
        >
          <FileUp className="size-4" />
          Choose file
        </Button>
        {file ? (
          <Chip className="mt-2" size="sm" variant="soft">
            <Chip.Label>{file.name}</Chip.Label>
          </Chip>
        ) : null}
      </Surface>

      <input
        ref={inputRef}
        type="file"
        accept={acceptedExtensions}
        className="sr-only"
        onChange={(event) => assignFile(event.target.files)}
      />

      {error ? <p className="text-sm text-danger">{error}</p> : null}

      <div className="flex flex-col items-center gap-2 px-1 pb-1">
        <Button
          className="min-w-[11.5rem] justify-center"
          isDisabled={!file || isImporting}
          onPress={handleImport}
        >
          {isImporting ? 'Importing...' : 'Import diagram'}
        </Button>
        <Button className="w-full max-w-[11.5rem] justify-center" variant="ghost" onPress={onCancel}>
          Cancel
        </Button>
      </div>
    </motionlessForm>
  )
}

function motionlessForm(props: { children: React.ReactNode; className?: string }) {
  return <div {...props} />
}