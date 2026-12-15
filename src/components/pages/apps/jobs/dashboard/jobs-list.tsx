'use client'

import { useEffect, useState } from 'react'

import { useAppInfo } from '@/components/edb/edb-settings'
import { BaseCol } from '@/components/layout/base-col'
import { VCenterRow } from '@/components/layout/v-center-row'
import { SearchBox } from '@/components/search-box'
import {
  GroupToggle,
  ToggleGroup,
} from '@/components/shadcn/ui/themed/baseui/toggle-group'
import { IconButton } from '@/components/shadcn/ui/themed/icon-button'
import { SideBarHeader } from '@/components/sidebar/resizable-sidebar'
import { VScrollPanel } from '@/components/v-scroll-panel'
import { RotateCw } from 'lucide-react'
import { JobDetailsSmallCard } from './job-details-small-card'
import { IJob, JobStatus, useJobsQuery } from './jobs-store'
import APP_INFO from './manifest.json'

export const REFRESH_INTERVAL_MS = 60000 * 2 // 2 minutes

export const STATUS_COLOR: Record<JobStatus, { bg: string; text: string }> = {
  submitted: { bg: 'bg-amber-100', text: 'text-amber-500' },
  dispatched: { bg: 'bg-purple-200', text: 'text-purple-500' },
  started: { bg: 'bg-amber-100', text: 'text-amber-500' },
  completed: { bg: 'bg-emerald-100', text: 'text-emerald-600' },
  error: { bg: 'bg-destructive', text: 'text-white' },
  canceled: { bg: 'bg-destructive', text: 'text-white' },
}

export function JobsList() {
  const { setAppInfo } = useAppInfo()

  const [filteredJobs, setFilteredJobs] = useState<IJob[]>([])
  const [search, setSearch] = useState<string>('')
  const [statusFilter, setStatusFilter] = useState<string>('all')

  const { jobSearchResults, refetchJobs, deleteJob } = useJobsQuery()

  useEffect(() => {
    setAppInfo(APP_INFO)
  }, [setAppInfo])

  // start a timer to periodically refetch job count and jobs
  useEffect(() => {
    const interval = setInterval(() => {
      //refetchJobCount()
      refetchJobs()
    }, REFRESH_INTERVAL_MS) // every 60 seconds

    return () => clearInterval(interval)
  }, [refetchJobs])

  useEffect(() => {
    if (!jobSearchResults) {
      return
    }

    setFilteredJobs(
      jobSearchResults.jobs.filter(
        (job) =>
          (statusFilter === 'all' || job.status === statusFilter) &&
          (search === '' ||
            job.id.toLowerCase().includes(search.toLowerCase()) ||
            job.name.toLowerCase().includes(search.toLowerCase()) ||
            job.type.toLowerCase().includes(search.toLowerCase()) ||
            job.status.toLowerCase().includes(search.toLowerCase()))
      )
    )
  }, [jobSearchResults, statusFilter, search])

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
    <BaseCol className="gap-2 grow h-full">
      <SideBarHeader>
        <SearchBox
          variant="alt"
          placeholder="Find jobs..."
          value={search}
          onTextChange={setSearch}
          className="text-xs"
          clear={() => setSearch('')}
          w="full"
        />
      </SideBarHeader>

      <VCenterRow className="gap-x-2 justify-between">
        <VCenterRow>
          <IconButton
            aria-label="Refresh"
            onClick={() => {
              //refetchJobCount()
              refetchJobs()
            }}
            title="Refresh jobs"
          >
            <RotateCw size={16} />
          </IconButton>
        </VCenterRow>

        <VCenterRow className="gap-x-2 justify-end">
          <ToggleGroup
            value={[statusFilter]}
            onValueChange={(v) => {
              if (v) {
                setStatusFilter(v[0])
              }
            }}
            size="toolbar"
            className="font-medium text-xs gap-px"
            //variant="app-theme"
          >
            <GroupToggle
              value="all"
              className="w-10"
              aria-label="Probability view"
            >
              All
            </GroupToggle>

            <GroupToggle
              value="running"
              className="w-16"
              aria-label="Running view"
            >
              Running
            </GroupToggle>
            <GroupToggle
              value="completed"
              className="w-18"
              aria-label="Completed view"
            >
              Completed
            </GroupToggle>
          </ToggleGroup>
        </VCenterRow>
      </VCenterRow>
      {/* <SummaryCards jobs={jobSearchResults?.jobs ?? []} /> */}
      <VScrollPanel className="grow h-full">
        <ul className="flex flex-col gap-y-2 mr-1">
          {(filteredJobs ?? []).map((job) => (
            <li key={job.id}>
              <JobDetailsSmallCard job={job} deleteJob={deleteJob} />
            </li>
          ))}
        </ul>
      </VScrollPanel>
    </BaseCol>
  )
}
