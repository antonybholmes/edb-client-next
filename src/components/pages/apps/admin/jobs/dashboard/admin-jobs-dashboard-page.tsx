'use client'

import { useEffect, useState } from 'react'

import { useAppInfo } from '@/components/edb/edb-settings'
import { AppHeaderIcon } from '@/components/header/app-header-icon'
import { AppInfoButton } from '@/components/header/app-info-button'
import { HeaderPortal } from '@/components/header/header-portal'
import { BaseCol } from '@/components/layout/base-col'
import { HCenterCol } from '@/components/layout/h-center-col'
import { VCenterRow } from '@/components/layout/v-center-row'
import { SearchBox } from '@/components/search-box'
import {
  GroupToggle,
  ToggleGroup,
} from '@/components/shadcn/ui/themed/baseui/toggle-group'
import { IconButton } from '@/components/shadcn/ui/themed/icon-button'
import { ShortcutLayout } from '@/layouts/shortcut-layout'
import { RotateCw } from 'lucide-react'

import { ClientLayout } from '@/app/client-layout'
import { useEdbAuth } from '@/components/edb/auth/edb-auth'
import { API_ADMIN_JOBS_URL } from '@/components/edb/edb'
import { httpFetch } from '@/lib/http/http-fetch'
import { bearerHeaders } from '@/lib/http/urls'
import { useQuery } from '@tanstack/react-query'
import {
  REFRESH_INTERVAL_MS,
  SummaryCards,
} from '../../../jobs/dashboard/jobs-dashboard-page'
import { IJob, IJobSearchResults } from '../../../jobs/dashboard/jobs-store'

import { PaginationComponent } from '@/components/pagination-component'
import { QueryBuilder } from '@/lib/http/query'
import { JobsTable } from './jobs-table'
import APP_INFO from './manifest.json'

export function AdminJobsDashboardPage() {
  const { setAppInfo } = useAppInfo()

  const [filteredJobs, setFilteredJobs] = useState<IJob[]>([])
  const [search, setSearch] = useState<string>('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [currentPage, setCurrentPage] = useState<number>(1)
  const [pageSize, setPageSize] = useState<number>(20)

  const { fetchAccessToken } = useEdbAuth()

  useEffect(() => {
    setAppInfo(APP_INFO)
  }, [setAppInfo])

  function useJobsQuery() {
    return useQuery({
      queryKey: ['admin-jobs', currentPage, pageSize],
      queryFn: async () => {
        try {
          const accessToken = await fetchAccessToken()

          if (!accessToken) {
            return null
          }

          const queryParams = new QueryBuilder()
          queryParams.append('page_size', pageSize)
          queryParams.append('page', currentPage)

          const res = await httpFetch.getJson<{ data: IJobSearchResults }>(
            `${API_ADMIN_JOBS_URL}?${queryParams.toString()}`,
            {
              headers: bearerHeaders(accessToken),
            }
          )

          return res.data
        } catch (e) {
          console.error('gene search error', e)
          throw e
        }
      },
    })
  }

  const { data: jobSearchResults, refetch: refetchJobs } = useJobsQuery()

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

  return (
    <>
      <HeaderPortal>
        <>
          <AppHeaderIcon />
          <AppInfoButton />
        </>
      </HeaderPortal>

      <ShortcutLayout title="Jobs" signInRequired={false}>
        <HCenterCol className="gap-4 grow">
          <BaseCol className="gap-4 w-9/10 lg:w-8/10 2xl:w-7/10 grow">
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
                <SearchBox
                  variant="alt"
                  placeholder="Find jobs..."
                  value={search}
                  onTextChange={setSearch}
                  className="text-xs w-80"
                  clear={() => setSearch('')}
                  rounded="full"
                  w="none"
                />

                <ToggleGroup
                  value={[statusFilter]}
                  onValueChange={(v) => {
                    if (v) {
                      setStatusFilter(v[0])
                    }
                  }}
                  size="toolbar"
                  className="font-medium text-xs gap-px"
                  rounded="full"
                  //variant="app-theme"
                >
                  <GroupToggle
                    value="all"
                    className="w-12"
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
                    className="w-20"
                    aria-label="Completed view"
                  >
                    Completed
                  </GroupToggle>
                </ToggleGroup>
              </VCenterRow>
            </VCenterRow>
            <SummaryCards jobs={jobSearchResults?.jobs ?? []} />

            {/* <ul className="flex flex-col gap-y-2">
              {(filteredJobs ?? []).map((job) => (
                <li key={job.id}>
                  <JobDetailsCard job={job} />
                </li>
              ))}
            </ul> */}

            <JobsTable jobs={filteredJobs ?? []} />

            <HCenterCol className="text-sm">
              {jobSearchResults && (
                <PaginationComponent
                  rounded="full"
                  itemCount={jobSearchResults.stats.count}
                  itemsPerPage={pageSize}
                  currentPage={currentPage}
                  setCurrentPage={(p) => {
                    setCurrentPage(p)
                  }}
                />
              )}
            </HCenterCol>
          </BaseCol>
        </HCenterCol>
      </ShortcutLayout>
    </>
  )
}

export function AdminJobsDashboardQueryPage() {
  return (
    <ClientLayout>
      <AdminJobsDashboardPage />
    </ClientLayout>
  )
}
