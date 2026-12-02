'use client'

import { format, parseISO } from 'date-fns'
import { useEffect, useState } from 'react'

import { ClientLayout } from '@/app/client-layout'

import { CenterLayout } from '@/layouts/center-layout'

import { VCenterRow } from '@/components/layout/v-center-row'
import { Button } from '@/components/shadcn/ui/themed/baseui/button'
import { IconButton } from '@/components/shadcn/ui/themed/icon-button'
import { TEXT_DOWNLOAD } from '@/consts'
import { capitalCase } from '@/lib/text/capital-case'
import { File, FolderOpen, RotateCw } from 'lucide-react'
import { IJob, useJobs } from './jobs-store'
import { JobsTable } from './jobs-table'

const REFRESH_INTERVAL_MS = 60000 * 5 // 5 minutes

export function JobsPage() {
  const [jobMap, setJobMap] = useState<Map<string, IJob[]>>(new Map())
  //const [account, setAccount] = useState<IAccount>({...DEFAULT_ACCOUNT})
  //const { token: csrf, fetchToken } = useCSRF()
  //const { signinMethod } = useEdbSignIn()

  const { jobCount, jobs, refetchJobCount, refetchJobs, getJobFileUrl } =
    useJobs()

  // start a timer to periodically refetch job count and jobs
  useEffect(() => {
    const interval = setInterval(() => {
      refetchJobCount()
      refetchJobs()
    }, REFRESH_INTERVAL_MS) // every 60 seconds

    return () => clearInterval(interval)
  }, [refetchJobCount, refetchJobs])

  useEffect(() => {
    if (!jobs) {
      return
    }

    const jobMap = new Map<string, IJob[]>()

    for (const job of jobs) {
      const existingJobs = jobMap.get(job.type) ?? []
      jobMap.set(job.type, [...existingJobs, job])
    }

    setJobMap(jobMap)
  }, [jobs])

  //logger.debug('form', csrfToken)

  // useEffect(() => {
  //   async function fetch() {
  //     const accessToken = await fetchAccessToken()

  //     //setUser(await getUser(accessToken))

  //     //setRoles(rolesFromAccessToken(accessToken))
  //   }

  //   fetch()
  // }, [])

  // useEffect(()=> {
  //   if (accessToken && reload) {
  //     refreshAccount()
  //   }
  // },[accessToken])

  return (
    <CenterLayout title="Jobs" signInRequired={false}>
      <VCenterRow>
        <IconButton
          aria-label="Refresh"
          onClick={() => {
            refetchJobCount()
            refetchJobs()
          }}
        >
          <RotateCw />
        </IconButton>
      </VCenterRow>
      <p>
        Total jobs: {jobCount?.count ?? 0}, Page size: {jobCount?.pageSize ?? 0}
        , Pages: {jobCount?.pages ?? 0}
      </p>
      <ul className="flex flex-col gap-y-2 w-9/10">
        {[...jobMap.entries()].sort().map(([type, jobs]) => (
          <li key={type}>
            <VCenterRow className="gap-x-1">
              <FolderOpen />
              <h2 className="text-lg font-bold">{capitalCase(type)}</h2>
            </VCenterRow>
            <ul className="flex flex-col gap-y-2 ml-6">
              {jobs.map((job) => (
                <li
                  key={job.id}
                  className="flex flex-col border-b border-border pb-2"
                >
                  <VCenterRow className="gap-x-1">
                    <FolderOpen />
                    <span className="grow">
                      {job.name ? job.name + ' (' + job.id + ')' : job.id}
                    </span>
                    <span>
                      {capitalCase(job.status)}{' '}
                      {format(parseISO(job.updatedAt), 'MMM d, yyyy HH:mm:ss')}
                    </span>
                  </VCenterRow>

                  <VCenterRow className="gap-x-1 ml-6">
                    <FolderOpen /> Files
                  </VCenterRow>
                  <VCenterRow className="gap-x-1 ml-12">
                    <FolderOpen /> Inputs
                  </VCenterRow>

                  <ul className="flex flex-col gap-y-1 ml-18">
                    {job.files
                      ?.filter((file) => file.role === 'input')
                      .map((file) => (
                        <li key={file.id} className="flex flex-col">
                          <VCenterRow className="gap-x-1">
                            <File />
                            <span className="grow">{file.filename}</span>
                            <span>
                              {format(
                                parseISO(file.createdAt),
                                'MMM d, yyyy HH:mm:ss'
                              )}
                            </span>
                          </VCenterRow>
                        </li>
                      ))}
                  </ul>

                  <VCenterRow className="gap-x-1 ml-12">
                    <FolderOpen /> Outputs
                  </VCenterRow>
                  {/* <span>Files: {job.files?.length ?? 0}</span> */}
                  <ul className="flex flex-col gap-y-1 ml-18">
                    {job.files
                      ?.filter((file) => file.role === 'output')
                      .map((file) => (
                        <li key={file.id} className="flex flex-col">
                          <VCenterRow className="gap-x-1">
                            <File />
                            <VCenterRow className="gap-x-1 grow">
                              <span>{file.filename}</span>
                              <Button
                                variant="secondary"
                                onClick={async () => {
                                  try {
                                    const downloadUrl =
                                      await getJobFileUrl(file)

                                    // force download
                                    const link = document.createElement('a')
                                    link.href = downloadUrl.url
                                    link.download = file.filename
                                    document.body.appendChild(link)
                                    link.click()
                                    document.body.removeChild(link)
                                  } catch (e) {
                                    console.error('gene search error', e)
                                    throw e
                                  }
                                }}
                              >
                                {TEXT_DOWNLOAD}
                              </Button>
                            </VCenterRow>
                            <span>
                              {format(
                                parseISO(file.createdAt),
                                'MMM d, yyyy HH:mm:ss'
                              )}
                            </span>
                          </VCenterRow>
                        </li>
                      ))}
                  </ul>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      <div className="border relative w-full">
        <JobsTable />
      </div>
    </CenterLayout>
  )
}

export function JobsQueryPage() {
  return (
    <ClientLayout>
      <JobsPage />
    </ClientLayout>
  )
}
