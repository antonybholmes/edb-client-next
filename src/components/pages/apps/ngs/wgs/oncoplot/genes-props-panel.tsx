import { VCenterRow } from '@/layout/v-center-row'

import { PropsPanel } from '@/components/props-panel'
import { TEXT_NAME, TEXT_OK } from '@/consts'
import { PlusIcon } from '@/icons/plus-icon'
import { downloadJson } from '@/lib/download-utils'
import { newUuid } from '@/lib/id'
import { Input } from '@/themed/baseui/input'

import { SortableItem } from '@/components/sortable-item'
import type { IDivProps } from '@/interfaces/div-props'
import { IconButton } from '@/themed/icon-button'

import { produce } from 'immer'

import { useDialogs } from '@/components/dialogs/dialogs'
import { DownloadIcon } from '@/components/icons/computer/download-icon'
import { TrashIcon } from '@/components/icons/trash-icon'
import { UploadIcon } from '@/components/icons/upload-icon'
import {
  getFileExt,
  onTextFileChange,
  openFilesDialog,
} from '@/components/pages/open-files'
import { FillButton } from '@/components/plot/fill-dropdown-menu'
import { Checkbox } from '@/components/shadcn/ui/themed/baseui/checkbox/check-box'
import { MenuSeparator } from '@/components/shadcn/ui/themed/baseui/dropdown-menu'
import { ToolbarSeparator } from '@/components/toolbar/toolbar-separator'
import { VScrollPanel } from '@/components/v-scroll-panel'
import { randomHexColor } from '@/lib/color/color'
import { cn } from '@/lib/shadcn-utils'
import { TRANS_COLOR_CLS } from '@/theme'
import { move } from '@dnd-kit/helpers'
import { DragDropProvider } from '@dnd-kit/react'

import { TRACK_ITEM_BUTTONS_CLS } from '../../seq-browser/track-items/seq-track-item'
import { useOncoplot } from './oncoplot-store'
import { type IOncoGene } from './oncoplot-utils'

interface IGeneElemProps {
  gene: IOncoGene
  index: number
  setDelGene?: (gene: IOncoGene) => void
}

function SortableGeneElem({ gene, index }: IGeneElemProps) {
  const { genes, setGenes } = useOncoplot()
  const { open: openDialog } = useDialogs()

  return (
    <SortableItem
      key={gene.id}
      id={gene.id}
      index={index}
      extChildren={
        <VCenterRow className={TRACK_ITEM_BUTTONS_CLS}>
          <button
            className={cn(
              TRANS_COLOR_CLS,
              'stroke-foreground/50 hover:stroke-red-400'
            )}
            onClick={() => {
              openDialog({
                variant: 'warning',
                payload: {
                  content: `Are you sure you want to delete ${gene.name}?`,
                  callback: (response) => {
                    if (response === TEXT_OK) {
                      setGenes(genes.filter((m) => m.id !== gene.id))
                    }
                  },
                },
              })
            }}
            title="Delete gene"
          >
            <TrashIcon />
          </button>
        </VCenterRow>
      }
    >
      <Checkbox
        checked={gene.show}
        onCheckedChange={(v) =>
          setGenes(
            produce(genes, (draft) => {
              const mut = draft.find((m) => m.id === gene.id)
              if (mut) {
                mut.show = v
              }
            })
          )
        }
      />

      <FillButton
        colors={[
          {
            color: gene.color,
            allowNoColor: false,
            onColorChange: ({ color }) => {
              setGenes(
                produce(genes, (draft) => {
                  const g = draft.find((m) => m.id === gene.id)
                  if (g) {
                    g.color = color
                  }
                })
              )
            },
          },
        ]}
      />

      <Input
        placeholder={TEXT_NAME}
        value={gene.name}
        className="grow min-w-0"
        onTextChange={(v) =>
          setGenes(
            produce(genes, (draft) => {
              const mut = draft.find((m) => m.id === gene.id)
              if (mut) {
                mut.name = v
              }
            })
          )
        }
      />
    </SortableItem>
  )
}

export function GenePropsPanel({ ref }: IDivProps) {
  //const [delFeature, setDelFeature] = useState<IProteinFeature | null>(null)

  const { genes, setGenes } = useOncoplot()

  // const { open: openDialog } = useDialogs()

  // const sensors = useSensors(
  //   useSensor(PointerSensor),
  //   useSensor(KeyboardSensor, {
  //     coordinateGetter: sortableKeyboardCoordinates,
  //   })
  // )

  async function openFeatureFiles(files: File[]) {
    if (files.length === 0) {
      return
    }
    const file = files[0]!
    const ext = getFileExt(file)

    if (ext === 'json') {
      const mutations = JSON.parse(await file.text())

      if (Array.isArray(mutations)) {
        setGenes(mutations as IOncoGene[])
      }
    }
  }

  return (
    <PropsPanel ref={ref} className="gap-y-2 pr-1">
      <VCenterRow className="justify-between gap-x-2">
        <VCenterRow>
          <IconButton
            onClick={() => {
              openFilesDialog({
                fileTypes: ['json'],
                onFileChange: (files) =>
                  onTextFileChange(files, ({ success, files }) => {
                    if (!success) {
                      return
                    }
                    openFeatureFiles(files)
                  }),
              })
            }}
            title="Open mutations"
          >
            <UploadIcon />
          </IconButton>

          <IconButton
            // ripple={false}
            onClick={() => downloadJson(genes, 'genes.json')}
            title="Save genes"
          >
            <DownloadIcon />
          </IconButton>

          <ToolbarSeparator />

          <IconButton
            // ripple={false}
            onClick={() =>
              setGenes(
                produce(genes, (draft) => {
                  draft.push({
                    id: newUuid(),
                    name: 'New gene',
                    color: randomHexColor(),
                    show: true,
                  })
                })
              )
            }
            title="Add gene"
          >
            <PlusIcon fill="stroke-foreground" />
          </IconButton>
        </VCenterRow>
      </VCenterRow>

      <MenuSeparator />

      <VScrollPanel>
        <DragDropProvider
          onDragEnd={(event) => {
            const newOrder = move(genes, event)

            setGenes(newOrder)
          }}
        >
          <ul className="flex flex-col  ">
            {genes.map((gene, gi) => {
              return <SortableGeneElem key={gene.id} gene={gene} index={gi} />
            })}
          </ul>
        </DragDropProvider>
      </VScrollPanel>
    </PropsPanel>
  )
}
