'use client'

import { TabbedDataFrames } from '@/components/pages/apps/matcalc/tabbed-dataframes'

import { FooterSlotPortal } from '@/components/toolbar/footer-portal'
import { ZoomSlider } from '@/toolbar/zoom-slider'

import { Toolbar, ToolbarMenu, ToolbarPanel } from '@/toolbar/toolbar'

import { useEffect, useState } from 'react'

import { ClientLayout } from '@/app/client-layout'
import { AppInfoButton } from '@/components/header/app-info-button'
import { HeaderPortal } from '@/components/header/header-portal'
import {
  TEXT_DOWNLOAD_AS_PNG,
  TEXT_DOWNLOAD_AS_SVG,
  TEXT_EXPORT,
  TEXT_SUBMIT,
} from '@/consts'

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

import { AppHeaderIcon } from '@/components/header/app-header-icon'

import { useAppInfo, useEdbSettings } from '@/components/edb/edb-settings'
import { useToolbarTabs } from '@/components/tabs/tab-provider'
import { useFooter } from '@/providers/footer-provider'
import { useSVG } from '@/providers/svg-provider'

import { ResizableSidebar } from '@/components/sidebar/resizable-sidebar'

import { useDialogs } from '@/components/dialogs/dialogs'
import { FileDropZoneInput } from '@/components/file-dropzone-input'
import { BaseCol } from '@/components/layout/base-col'
import { VCenterRow } from '@/components/layout/v-center-row'
import {
  useJobs,
  useJobsQuery,
} from '@/components/pages/apps/jobs/dashboard/jobs-store'
import { Button } from '@/components/shadcn/ui/themed/baseui/button'
import { Input } from '@/components/shadcn/ui/themed/baseui/input'
import { format } from 'date-fns'
import { OptsSidebarMenu } from '../../matcalc/data/opts-sidebar-menu'
import { MatcalcDialogsRoot } from '../../matcalc/matcalc-dialogs'
import { JobsList } from '../dashboard/jobs-list'
import { HomeToolbar } from './toolbars/home-toolbar'
import { ViewToolbar } from './toolbars/view-toolbar'

const REFRESH_DELAY_MS = 3000

export function CrisprJobPage() {
  const { setAppInfo } = useAppInfo()

  const [showFileMenu, setShowFileMenu] = useState(false)
  const [name, setName] = useState('My Crispr Job')
  const { settings: edbSettings } = useEdbSettings()

  const [selectedFile, setSelectedFile] = useState<File | null>(null)

  const { setTabs: setToolbarTabs } = useToolbarTabs()

  const { autoSave } = useSVG()

  const { addDFSize } = useFooter()

  const { jobSearchResults, refreshJobs, deleteJob } = useJobsQuery({
    types: ['crispr'],
  })

  const { submitCrisprJob } = useJobs()

  const { open: openDialog } = useDialogs()

  useEffect(() => {
    addDFSize()
  }, [addDFSize])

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
        id: 'View',
        component: ViewToolbar,
      },
    ])
  }, [setToolbarTabs])

  const fileMenuTabs: ITab[] = [
    {
      id: TEXT_EXPORT,
      icon: <ExportIcon />,
      render: (
        <>
          <DropdownMenuItem
            aria-label={TEXT_DOWNLOAD_AS_PNG}
            onClick={() => {
              autoSave(`network.png`)
            }}
          >
            <FileImageIcon stroke="" />
            <span>{TEXT_DOWNLOAD_AS_PNG}</span>
          </DropdownMenuItem>
          <DropdownMenuItem
            aria-label={TEXT_DOWNLOAD_AS_SVG}
            onClick={() => {
              autoSave(`network.svg`)
            }}
          >
            <span>{TEXT_DOWNLOAD_AS_SVG}</span>
          </DropdownMenuItem>
        </>
      ),
    },
  ]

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
          />
          <ToolbarPanel
            tabShortcutMenu={
              <OptsSidebarMenu open={edbSettings.sidebar.show} />
            }
          />
        </Toolbar>

        <ResizableSidebar side="right">
          <ResizablePanelGroup orientation="vertical" className="px-2 h-full">
            <ResizablePanel
              id="submit"
              defaultSize="70%"
              minSize="0%"
              className="flex flex-col text-sm"
              collapsible={true}
            >
              {/* <ExtScrollCard></ExtScrollCard> */}

              <BaseCol className="gap-8">
                <VCenterRow className="gap-2">
                  <span className="w-24 grow-0">Job Name</span>
                  <Input
                    placeholder="Job Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </VCenterRow>
                <VCenterRow className="gap-2">
                  <span className="w-24 grow-0">File</span>
                  <FileDropZoneInput
                    onFileSelect={(file) => {
                      console.log(file)
                      setSelectedFile(file)
                    }}
                  />
                </VCenterRow>

                <VCenterRow className="justify-end">
                  <Button
                    variant="app-theme"
                    onClick={async () => {
                      if (!selectedFile) {
                        openDialog({
                          variant: 'error',
                          payload: {
                            title: APP_INFO.name,
                            content: 'You must select an input file.',
                          },
                        })
                        return
                      }

                      try {
                        const job = await submitCrisprJob(name, selectedFile)

                        // wait 4 seconds and then run refreshJobs to give
                        // the job time to appear in the jobs list.
                        setTimeout(refreshJobs, REFRESH_DELAY_MS)

                        openDialog({
                          variant: 'success',
                          payload: {
                            title: APP_INFO.name,
                            content: (
                              <>
                                <p>
                                  Your job <strong>"{name}"</strong> was
                                  successfully submitted at{' '}
                                  <strong>
                                    {format(
                                      new Date(job.createdAt),
                                      'MMM, dd yyyy HH:mm:ss'
                                    )}
                                  </strong>
                                  .
                                </p>
                                <p>
                                  Check your email for updates or use the jobs
                                  dashboard to track its progress using this ID:{' '}
                                  <strong>{job.id}</strong>.
                                </p>
                              </>
                            ),
                          },
                        })
                      } catch (error) {
                        console.error(error)
                      }
                    }}
                  >
                    {TEXT_SUBMIT}
                  </Button>
                </VCenterRow>
              </BaseCol>
            </ResizablePanel>
            <ThinVResizeHandle />
            <ResizablePanel
              id="output"
              defaultSize="30%"
              minSize="0%"
              collapsible={true}
            >
              <TabbedDataFrames className="relative grow overflow-hidden" />
            </ResizablePanel>
          </ResizablePanelGroup>

          <JobsList
            jobs={jobSearchResults?.jobs ?? []}
            refreshJobs={refreshJobs}
            deleteJob={deleteJob}
          />
        </ResizableSidebar>

        <FooterSlotPortal slot="footer-right">
          <ZoomSlider />
        </FooterSlotPortal>
      </ShortcutLayout>
    </>
  )
}

export function CrisprJobQueryPage() {
  return (
    <ClientLayout>
      <CrisprJobPage />
    </ClientLayout>
  )
}
