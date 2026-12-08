'use client'

import { TabbedDataFrames } from '@/components/pages/apps/matcalc/tabbed-dataframes'

import { FooterPortal } from '@/components/toolbar/footer-portal'
import { ZoomSlider } from '@/toolbar/zoom-slider'

import { Toolbar, ToolbarMenu, ToolbarPanel } from '@/toolbar/toolbar'

import { useEffect, useState } from 'react'

import { ClientLayout } from '@/app/client-layout'
import { AppInfoButton } from '@/components/header/app-info-button'
import { HeaderPortal } from '@/components/header/header-portal'
import {
  TEXT_DOWNLOAD_AS_CSV,
  TEXT_DOWNLOAD_AS_PNG,
  TEXT_DOWNLOAD_AS_SVG,
  TEXT_DOWNLOAD_AS_TXT,
  TEXT_EXPORT,
  TEXT_OPEN_FILE,
  TEXT_SAVE_AS,
  TEXT_SAVE_TABLE,
} from '@/consts'

import { FileIcon } from '@/components/icons/computer/file-icon'
import { FileImageIcon } from '@/components/icons/computer/file-image-icon'
import { DropdownMenuItem } from '@/components/shadcn/ui/themed/baseui/dropdown-menu'
import { type ITab } from '@/components/tabs/tab-provider'
import { ExportIcon } from '@/icons/export-icon'
import { ShortcutLayout } from '@/layouts/shortcut-layout'
import {
  ResizablePanel,
  ResizablePanelGroup,
  ThinVResizeHandle,
} from '@/themed/resizable'

import APP_INFO from './manifest.json'

import { useDialogs } from '@/components/dialogs/dialogs'
import { ExtScrollCard } from '@/components/ext-scroll-card/ext-scroll-card'
import { AppHeaderIcon } from '@/components/header/app-header-icon'

import { useAppInfo, useEdbSettings } from '@/components/edb/edb-settings'
import { DownloadIcon } from '@/components/icons/computer/download-icon'
import { BaseCol } from '@/components/layout/base-col'
import { BaseRow } from '@/components/layout/base-row'
import { IconButton } from '@/components/shadcn/ui/themed/icon-button'
import { useToolbarTabs } from '@/components/tabs/tab-provider'
import { useFooter } from '@/providers/footer-provider'
import { useSVG } from '@/providers/svg-provider'

import { ResizableSidebar } from '@/components/sidebar/resizable-sidebar'

import { ToolbarButton } from '@/components/toolbar/toolbar-button'
import { AnnotationDataFrame } from '@/lib/dataframe/annotation-dataframe'
import { DataFrameReader } from '@/lib/dataframe/dataframe-reader'
import { httpFetch } from '@/lib/http/http-fetch'
import { textToLines } from '@/lib/text/lines'

import { OptsSidebarMenu } from '../../../matcalc/data/opts-sidebar-menu'
import { useAllPlots } from '../../../matcalc/history/history-provider/history-hooks'
import { useHistory } from '../../../matcalc/history/history-provider/history-provider'
import { useSave } from '../../../matcalc/hooks/save'
import { MatcalcDialogsRoot } from '../../../matcalc/matcalc-dialogs'

import { OpenIcon } from '@/components/icons/computer/open-icon'
import { UploadIcon } from '@/components/icons/upload-icon'
import { CenterRow } from '@/components/layout/center-row'
import { VCenterRow } from '@/components/layout/v-center-row'
import {
  onTextFileChange,
  openFilesDialog,
} from '@/components/pages/open-files'
import { Input } from '@/components/shadcn/ui/themed/baseui/input'
import { RunningIndicator } from '@/components/toolbar/running-indicator'
import { produce } from 'immer'
import { useOpenFiles } from '../../../matcalc/hooks/open'
import { ExtGseaPropsPanel } from './ext-gsea-props-panel'
import {
  ExtGseaProvider,
  IExtGseaPlot,
  useExtGseaContext,
} from './ext-gsea-provider'
import { useExtGseaSettings } from './ext-gsea-settings'
import { ExtGseaSvg } from './svg/ext-gsea-svg'
import { HomeToolbar } from './toolbars/home-toolbar'
import { ViperToolbar } from './toolbars/viper-toolbar'

export function ExtGseaPage() {
  const { setAppInfo } = useAppInfo()

  const [showFileMenu, setShowFileMenu] = useState(false)
  const { openDataFrames } = useOpenFiles({ mode: 'set' })
  const { open: openDialog } = useDialogs()
  const { settings, updateSettings } = useExtGseaSettings()
  const { settings: edbSettings } = useEdbSettings()

  const { plot } = useExtGseaContext()

  const { openFile, updatePlot } = useHistory()

  const { setTabs: setToolbarTabs } = useToolbarTabs()

  const { autoSave } = useSVG()

  const { save } = useSave()
  const { addDFSize } = useFooter()

  useEffect(() => {
    addDFSize()
  }, [addDFSize])

  // useEffect(() => {
  //   openFile('Motifs')
  // }, [openFile])

  // useEffect(() => {
  //   if (dfTab?.id) {
  //     //goto({ file, sheet: dfTab.id }) //, 'sheet')
  //   }
  // }, [dfTab?.id])

  // useEffect(() => {
  //   if (sheet.id) {
  //     setDFTab(sheet.id)
  //   }
  // }, [sheet.id, setDFTab])

  useEffect(() => {
    setAppInfo(APP_INFO)
  }, [setAppInfo])

  useEffect(() => {
    setToolbarTabs([
      {
        id: 'Home',
        component: HomeToolbar,
      },
      {
        id: 'Viper',
        component: ViperToolbar,
      },
    ])
  }, [setToolbarTabs])

  const fileMenuTabs: ITab[] = [
    {
      id: 'Open',
      icon: <OpenIcon variant="colorful" />,
      render: (
        <DropdownMenuItem
          aria-label={TEXT_OPEN_FILE}
          onClick={() =>
            openFilesDialog({
              onFileChange: (files) => {
                onTextFileChange(files, ({ success, files }) => {
                  if (!success) {
                    return
                  }
                  openDataFrames(files, { indexCols: 1 })
                })
              },
            })
          }
        >
          <UploadIcon stroke="" />

          <span>{TEXT_OPEN_FILE}</span>
        </DropdownMenuItem>
      ),
    },
    {
      id: TEXT_SAVE_AS,
      render: (
        <>
          <DropdownMenuItem
            aria-label="Download as TXT"
            onClick={() => {
              save('gsea-bubble.txt', 'txt')
            }}
          >
            <FileIcon stroke="" />
            <span>{TEXT_DOWNLOAD_AS_TXT}</span>
          </DropdownMenuItem>
          <DropdownMenuItem
            aria-label="Download as CSV"
            onClick={() => {
              save('gsea-bubble.csv', 'csv')
            }}
          >
            <span>{TEXT_DOWNLOAD_AS_CSV}</span>
          </DropdownMenuItem>
        </>
      ),
    },
    {
      id: TEXT_EXPORT,
      icon: <ExportIcon />,
      render: (
        <>
          <DropdownMenuItem
            aria-label={TEXT_DOWNLOAD_AS_PNG}
            onClick={() => {
              autoSave(`gsea-bubble.png`)
            }}
          >
            <FileImageIcon stroke="" />
            <span>{TEXT_DOWNLOAD_AS_PNG}</span>
          </DropdownMenuItem>
          <DropdownMenuItem
            aria-label={TEXT_DOWNLOAD_AS_SVG}
            onClick={() => {
              autoSave(`gsea-bubble.svg`)
            }}
          >
            <span>{TEXT_DOWNLOAD_AS_SVG}</span>
          </DropdownMenuItem>
        </>
      ),
    },
  ]

  async function loadTestData() {
    const res = await httpFetch.getText('/data/test/gsea/viper.txt')

    const lines = textToLines(res)

    const table = new DataFrameReader().indexCols(1).read(lines)

    openFile(`Viper Test`, {
      sheets: [table.setName('Viper Test') as AnnotationDataFrame],
      mode: 'set',
    })
  }

  return (
    <>
      <HeaderPortal>
        <>
          <AppHeaderIcon />
          <AppInfoButton />
        </>
      </HeaderPortal>

      <MatcalcDialogsRoot />

      <ShortcutLayout signInRequired={false}>
        <Toolbar>
          <ToolbarMenu
            open={showFileMenu}
            onOpenChange={setShowFileMenu}
            fileMenuTabs={fileMenuTabs}
            rightShortcuts={
              <>
                <ToolbarButton
                  onClick={() => loadTestData()}
                  title="Load test data."
                >
                  Test data
                </ToolbarButton>
              </>
            }
          />
          <ToolbarPanel
            tabShortcutMenu={
              <OptsSidebarMenu open={edbSettings.sidebar.show} />
            }
          />
        </Toolbar>

        <ResizableSidebar side="right">
          <ResizablePanelGroup
            orientation="vertical"
            className="px-2 h-full"
            //autoSaveId="rev-comp-vert"
          >
            <ResizablePanel
              id="chart"
              defaultSize="70%"
              minSize="0%"
              className="flex flex-col text-sm gap-y-2"
              collapsible={true}
            >
              <CenterRow className="gap-x-8 text-xs">
                <VCenterRow className="gap-x-1.5">
                  <span>Phenotypes</span>

                  <Input
                    placeholder="Phenotype 1..."
                    value={settings.phenotypes.p1.name}
                    onTextChange={(v) =>
                      updateSettings(
                        produce(settings, (draft) => {
                          draft.phenotypes.p1.name = v
                        })
                      )
                    }
                    w="md"
                    inputCls="text-center"
                  />
                  <span>vs</span>

                  <Input
                    placeholder="Phenotype 2..."
                    value={settings.phenotypes.p2.name}
                    onTextChange={(v) =>
                      updateSettings(
                        produce(settings, (draft) => {
                          draft.phenotypes.p2.name = v
                        })
                      )
                    }
                    w="md"
                    inputCls="text-center"
                  />
                </VCenterRow>

                {plot && plot.results.length > 0 && (
                  <VCenterRow className="gap-x-1.5">
                    <span>Genesets</span>

                    <Input
                      placeholder="Geneset 1..."
                      value={plot.results[0].gs1.name}
                      onTextChange={(v) =>
                        updatePlot(
                          produce(plot, (draft) => {
                            for (let i = 0; i < draft.results.length; i++) {
                              draft.results[i].gs1.name = v
                            }
                          })
                        )
                      }
                      w="md"
                      inputCls="text-center"
                    />
                    <span>vs</span>
                    <Input
                      placeholder="Geneset 2..."
                      value={plot.results[0].gs2.name}
                      onTextChange={(v) =>
                        updatePlot(
                          produce(plot, (draft) => {
                            for (let i = 0; i < draft.results.length; i++) {
                              draft.results[i].gs2.name = v
                            }
                          })
                        )
                      }
                      w="md"
                      inputCls="text-center"
                    />
                  </VCenterRow>
                )}
              </CenterRow>
              <ExtScrollCard>
                <RunningIndicator
                  id="ext-gsea"
                  //message="Running Extended GSEA..."
                  className="w-full p-4"
                >
                  {plot && <ExtGseaSvg />}
                </RunningIndicator>
              </ExtScrollCard>
            </ResizablePanel>
            <ThinVResizeHandle />
            <ResizablePanel
              //className="flex flex-col text-sm"
              id="output"
              defaultSize="30%"
              minSize="0%"
              collapsible={true}
            >
              <BaseRow className="gap-x-2 grow h-full">
                <BaseCol className="shrink-0">
                  <IconButton
                    title={TEXT_SAVE_TABLE}
                    onClick={() => {
                      openDialog({
                        variant: 'save',
                        payload: {
                          name: 'gsea-bubble',
                          callback: (data) => {
                            save(data.name, data.format.ext)
                          },
                        },
                      })
                    }}
                  >
                    <DownloadIcon />
                  </IconButton>
                </BaseCol>
                <TabbedDataFrames className="relative grow overflow-hidden" />
              </BaseRow>
            </ResizablePanel>
          </ResizablePanelGroup>

          <ExtGseaPropsPanel />
        </ResizableSidebar>

        <FooterPortal className="justify-between">
          <></>
          <></>
          <ZoomSlider />
        </FooterPortal>
      </ShortcutLayout>
    </>
  )
}

export function ExtGseaPlotPage() {
  const allPlots = useAllPlots()

  return (
    <ExtGseaProvider
      plot={allPlots.length > 0 ? (allPlots[0] as IExtGseaPlot) : undefined}
    >
      <ExtGseaPage />
    </ExtGseaProvider>
  )
}

export function ExtGseaQueryPage() {
  return (
    <ClientLayout>
      <ExtGseaPlotPage />
    </ClientLayout>
  )
}
