'use client'

import { format, parseISO } from 'date-fns'
import { useMemo } from 'react'

import { useDialogs } from '@/components/dialogs/dialogs'
import { TrashIcon } from '@/components/icons/trash-icon'
import { BaseCol } from '@/components/layout/base-col'
import { VCenterRow } from '@/components/layout/v-center-row'
import { Button } from '@/components/shadcn/ui/themed/baseui/button'
import { download } from '@/lib/download-utils'
import { cn } from '@/lib/shadcn-utils'
import { capitalCase } from '@/lib/text/capital-case'
import { Copy } from 'lucide-react'
import { StatusBadge } from './job-cards'
import { IJob, JOB_TYPE_COLORS, useJobs } from './jobs-store'

export function JobDetailsSmallCard({
  job,
  deleteJob,
}: {
  job: IJob
  deleteJob: (id: string) => void
}) {
  const { open: openDialog } = useDialogs()

  const { getJobFileUrl } = useJobs()

  const inputFiles = useMemo(
    () => job.jobFiles.filter((file) => file.role === 'input'),
    [job.jobFiles]
  )

  const outputFiles = useMemo(
    () => job.jobFiles.filter((file) => file.role === 'output'),
    [job.jobFiles]
  )

  const zipFiles = useMemo(
    () =>
      outputFiles.filter((jobFile) => jobFile.file.filename.endsWith('.zip')),
    [outputFiles]
  )

  return (
    <BaseCol className="rounded-xl bg-background border border-border/70 overflow-hidden hover:shadow-md trans-shadow">
      <BaseCol className="p-3 gap-2">
        <VCenterRow className="gap-2 justify-between">
          <VCenterRow className="gap-1">
            <VCenterRow
              className={cn(
                'text-xs font-medium rounded-full px-3 h-7',
                JOB_TYPE_COLORS[job.type]
              )}
            >
              {capitalCase(job.type)}
            </VCenterRow>
            <StatusBadge job={job} />
          </VCenterRow>
          <button
            title="Delete Job"
            aria-label="Delete Job"
            className="trans-color text-foreground/50 hover:text-destructive"
            onClick={() => {
              openDialog({
                variant: 'warning',
                payload: {
                  title: 'Confirm Delete',
                  content: 'Are you sure you want to delete this job?',
                  callback: () => {
                    deleteJob(job.id)
                  },
                },
              })
            }}
          >
            <TrashIcon />
          </button>
        </VCenterRow>

        <BaseCol className="gap-2">
          <BaseCol>
            <VCenterRow className="gap-2">
              <span className="text-xs">{job.id}</span>
              <button onClick={() => navigator.clipboard.writeText(job.id)}>
                <Copy className="text-foreground/50" size={16} />
              </button>
            </VCenterRow>
            <span className="text-sm font-semibold">{job.name}</span>
            <span className="text-xs text-foreground/50 tracking-tight">
              {format(parseISO(job.createdAt), 'MMM d, yyyy HH:mm a')}
            </span>
          </BaseCol>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <BaseCol>
              <span className="uppercase text-foreground/50">
                Inputs{inputFiles.length > 0 ? ` (${inputFiles.length})` : ''}
              </span>
              <span className="font-medium">
                {inputFiles.map((jobFile) => jobFile.file.filename).join(', ')}
              </span>
            </BaseCol>

            <VCenterRow className="gap-2 justify-end text-xs">
              {job.status === 'completed' && zipFiles.length > 0 && (
                <Button
                  variant="secondary"
                  onClick={async () => {
                    const file = zipFiles[0]
                    try {
                      const downloadUrl = await getJobFileUrl(file)

                      download(downloadUrl.url, file.file.filename)
                    } catch (e) {
                      console.error('gene search error', e)
                      throw e
                    }
                  }}
                >
                  Output (.zip)
                </Button>
              )}
            </VCenterRow>

            {/* <BaseCol>
              <span className="uppercase text-xs font-semibold text-foreground/50">
                Outputs
                {outputFiles.length > 0 ? ` (${outputFiles.length})` : ''}
              </span>
              <span className="text-sm">
                {outputFiles.map((jobFile) => (
                  <PreFetchedLink
                    key={jobFile.file.filename}
                    jobFile={jobFile}
                  />
                ))}
              </span>
            </BaseCol> */}
          </div>
          <div className="flex flex-row items-start"></div>
        </BaseCol>
      </BaseCol>
    </BaseCol>
  )
}
