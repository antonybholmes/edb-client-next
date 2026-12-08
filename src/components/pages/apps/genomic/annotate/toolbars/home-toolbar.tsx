import { useDialogs } from '@/components/dialogs/dialogs'
import { useGenomes } from '@/components/edb/genome'
import { DownloadIcon } from '@/components/icons/computer/download-icon'
import { PlayIcon } from '@/components/icons/play-icon'
import { openFilesDialog } from '@/components/pages/open-files'
import { Checkbox } from '@/components/shadcn/ui/themed/baseui/checkbox/check-box'
import { NumericalInput } from '@/components/shadcn/ui/themed/numerical-input'
import { ToolbarButton } from '@/components/toolbar/toolbar-button'
import { ToolbarCol } from '@/components/toolbar/toolbar-col'
import { ToolbarIconButton } from '@/components/toolbar/toolbar-icon-button'
import { ToolbarOpenFile } from '@/components/toolbar/toolbar-open-files'
import { ToolbarRow } from '@/components/toolbar/toolbar-row'
import { ToolbarTabGroup } from '@/components/toolbar/toolbar-tab-group'
import { TEXT_FILE } from '@/consts'
import { AnnotationDataFrame } from '@/lib/dataframe/annotation-dataframe'
import { BaseDataFrame } from '@/lib/dataframe/base-dataframe'
import { newUuid } from '@/lib/id'
import { capitalizeFirstWord } from '@/lib/text/capital-case'
import { useFooter } from '@/providers/footer-provider'
import { useCurrentSheets } from '../../../matcalc/history/history-provider/history-contexts'
import { useHistory } from '../../../matcalc/history/history-provider/history-provider'
import { useBasicSaveAs } from '../../../matcalc/hooks/save'
import { useAnnotations } from '../annotate-store'
import { useAnnotateWorker } from '../annotate-worker'
import { useOpen } from '../use-open'

export function HomeToolbar() {
  const { open: openDialog } = useDialogs()
  const { run: runAnnotate } = useAnnotateWorker()

  const { onFileChange } = useOpen()
  const { sheets } = useCurrentSheets()
  const { addSheets } = useHistory()
  const { saveAs } = useBasicSaveAs()
  const { gtf } = useGenomes()
  const { settings, updateSettings } = useAnnotations()
  const { addIndicator, remove: removeFooter } = useFooter()

  async function annotate() {
    if (!gtf) {
      return
    }
    const id = addIndicator('Running....')

    runAnnotate(
      {
        id: newUuid(),
        df: (sheets[0] as BaseDataFrame).values,
        columns: (sheets[0] as BaseDataFrame).colNames,
        assembly: gtf.assembly,
        closest: settings.closest,
        tss: settings.tss,
        useOfficialGenes: settings.useOfficialGenes,
      },
      (data) => {
        const { error, table, header } = data

        if (error === null) {
          const df = new AnnotationDataFrame({ data: table, columns: header })

          addSheets([df], { message: `Annotated` })
        } else {
          openDialog({
            variant: 'alert',
            payload: {
              content: capitalizeFirstWord(error) + '.',
            },
          })
        }

        removeFooter(id)
      }
    )
  }

  return (
    <>
      <ToolbarTabGroup title={TEXT_FILE} className="items-start">
        <ToolbarOpenFile
          onClick={() => {
            openFilesDialog({
              onFileChange,
            })
          }}
        />
        <ToolbarCol>
          <ToolbarRow>
            <ToolbarIconButton
              title="Download table to device"
              onClick={() => saveAs()}
            >
              <DownloadIcon />
            </ToolbarIconButton>
          </ToolbarRow>
        </ToolbarCol>
      </ToolbarTabGroup>

      <ToolbarTabGroup title="Annotate">
        {' '}
        <ToolbarRow>
          <ToolbarButton title="Annotate locations" onClick={annotate}>
            <PlayIcon />
            <span>Annotate</span>
          </ToolbarButton>
        </ToolbarRow>
      </ToolbarTabGroup>

      <ToolbarTabGroup title="TSS" className="gap-x-2">
        <ToolbarCol gap="gap-x-2">
          <ToolbarRow gap="gap-x-1">
            <span>5'</span>
            <NumericalInput
              h="toolbar"
              value={settings.tss.prom5p}

              limit={[0, 1000000]}
              dp={0}
              step={1000}
              onNumChange={(value) =>
                updateSettings({
                  ...settings,
                  tss: { ...settings.tss, prom5p: value },
                })
              }

              w="xs"
            />
          </ToolbarRow>
          <ToolbarRow gap="gap-x-1">
            <span>3'</span>
            <NumericalInput
              h="toolbar"

              value={settings.tss.prom3p}
              limit={[0, 1000000]}
              dp={0}
              step={1000}

              onNumChange={(value) =>
                updateSettings({
                  ...settings,
                  tss: { ...settings.tss, prom3p: value },
                })
              }
              w="xs"
            />
          </ToolbarRow>
        </ToolbarCol>
      </ToolbarTabGroup>

      <ToolbarTabGroup title="Options" className="gap-x-2">
        <ToolbarCol gap="gap-x-2">
          <ToolbarRow gap="gap-x-1">
            <span>Closest genes</span>
            <NumericalInput
              h="toolbar"
              value={settings.closest}
              onNumChange={(value) =>
                updateSettings({ ...settings, closest: value })
              }
              limit={[0, 10]}
              dp={0}
              step={1}
            />
          </ToolbarRow>
          <ToolbarRow>
            <Checkbox
              checked={settings.useOfficialGenes}
              onCheckedChange={(value) =>
                updateSettings({ ...settings, useOfficialGenes: value })
              }
            >
              Official genes
            </Checkbox>
          </ToolbarRow>
        </ToolbarCol>
      </ToolbarTabGroup>
    </>
  )
}
