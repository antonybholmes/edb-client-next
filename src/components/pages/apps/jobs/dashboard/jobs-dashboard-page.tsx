'use client'

import { format, parseISO } from 'date-fns'
import {
  ComponentProps,
  MouseEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'

import { ClientLayout } from '@/app/client-layout'

import { useDialogs } from '@/components/dialogs/dialogs'
import { useAppInfo } from '@/components/edb/edb-settings'
import { AppHeaderIcon } from '@/components/header/app-header-icon'
import { AppInfoButton } from '@/components/header/app-info-button'
import { HeaderPortal } from '@/components/header/header-portal'
import { SpinningIcon } from '@/components/icons/spinning-icon'
import { TrashIcon } from '@/components/icons/trash-icon'
import { BaseCol } from '@/components/layout/base-col'
import { HCenterCol } from '@/components/layout/h-center-col'
import { VCenterRow } from '@/components/layout/v-center-row'
import { BaseLink } from '@/components/link/base-link'
import { SearchBox } from '@/components/search-box'
import { Button } from '@/components/shadcn/ui/themed/baseui/button'
import {
  GroupToggle,
  ToggleGroup,
} from '@/components/shadcn/ui/themed/baseui/toggle-group'
import { IconButton } from '@/components/shadcn/ui/themed/icon-button'
import { ShortcutLayout } from '@/layouts/shortcut-layout'
import { download } from '@/lib/download-utils'
import { cn } from '@/lib/shadcn-utils'
import { capitalCase } from '@/lib/text/capital-case'
import { Check, Copy, RefreshCw, RotateCw } from 'lucide-react'
import {
  IJob,
  IJobFile,
  ISignedUrl,
  JOB_TYPE_COLORS,
  JobStatus,
  useJobs,
} from './jobs-store'
import APP_INFO from './manifest.json'

export const REFRESH_INTERVAL_MS = 60000 * 2 // 2 minutes

export const STATUS_COLOR: Record<JobStatus, { bg: string; text: string }> = {
  submitted: { bg: 'bg-amber-100', text: 'text-amber-500' },
  dispatched: { bg: 'bg-purple-200', text: 'text-purple-500' },
  started: { bg: 'bg-amber-100', text: 'text-amber-500' },
  completed: { bg: 'bg-emerald-100', text: 'text-emerald-600' },
  error: { bg: 'bg-destructive', text: 'text-white' },
  failed: { bg: 'bg-destructive', text: 'text-white' },
  canceled: { bg: 'bg-destructive', text: 'text-white' },
}

export function JobsDashboardPage() {
  const { setAppInfo } = useAppInfo()

  const [filteredJobs, setFilteredJobs] = useState<IJob[]>([])
  const [search, setSearch] = useState<string>('')
  const [statusFilter, setStatusFilter] = useState<string>('all')

  const { jobSearchResults, refetchJobs, deleteJob, deleteJobs } = useJobs()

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
    <>
      <HeaderPortal>
        <>
          <AppHeaderIcon />
          <AppInfoButton />
        </>
      </HeaderPortal>

      <ShortcutLayout title="Jobs" signInRequired={false}>
        <HCenterCol className=" gap-4">
          <BaseCol className="gap-4 w-9/10 lg:w-8/10 2xl:w-7/10">
            {/* <p>
              Total jobs: {jobCount?.count ?? 0}, Page size:{' '}
              {jobCount?.pageSize ?? 0}, Pages: {jobCount?.pages ?? 0}
            </p> */}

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
                  className="font-medium text-xs"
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
                    className="w-18"
                    aria-label="Completed view"
                  >
                    Completed
                  </GroupToggle>
                </ToggleGroup>
              </VCenterRow>
            </VCenterRow>
            <SummaryCards jobs={jobSearchResults?.jobs ?? []} />
            <ul className="flex flex-col gap-y-2">
              {(filteredJobs ?? []).map((job) => (
                <li key={job.id}>
                  <JobDetailsCard job={job} />
                </li>
              ))}
            </ul>
          </BaseCol>
        </HCenterCol>
      </ShortcutLayout>
    </>
  )
}

export function JobDetailsCard({ job }: { job: IJob }) {
  const { open: openDialog } = useDialogs()

  const { getJobFileUrl } = useJobs()

  const { deleteJob, refetchJobs } = useJobs()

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

        <div className="flex flex-col xl:flex-row gap-4">
          <div className="grid grid-cols-1 xl:grid-cols-2 grow gap-2">
            <BaseCol>
              <VCenterRow className="gap-2">
                <span className="text-sm">{job.id}</span>
                <button onClick={() => navigator.clipboard.writeText(job.id)}>
                  <Copy className="text-foreground/50" size={16} />
                </button>
              </VCenterRow>
              <span className="font-semibold">{job.name}</span>
              <span className="text-sm text-foreground/50 tracking-tight">
                {format(parseISO(job.createdAt), 'MMM d, yyyy HH:mm a')}
              </span>
            </BaseCol>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <BaseCol>
                <span className="uppercase text-xs font-semibold text-foreground/50">
                  Inputs{inputFiles.length > 0 ? ` (${inputFiles.length})` : ''}
                </span>
                <span className="text-sm">
                  {inputFiles
                    .map((jobFile) => jobFile.file.filename)
                    .join(', ')}
                </span>
              </BaseCol>
              <BaseCol>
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
              </BaseCol>
            </div>
          </div>
          <div className="flex flex-row items-start">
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
          </div>
        </div>
      </BaseCol>
      {job.status === 'completed' && (
        <VCenterRow className="bg-foreground/5 p-2 justify-end text-xs">
          {zipFiles.length > 0 && (
            <Button
              className="font-medium"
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
              Download Output (.zip)
            </Button>
          )}
        </VCenterRow>
      )}
    </BaseCol>
  )
}

export function StatusBadge({ job }: { job: IJob }) {
  console.log(job.status)
  return (
    <VCenterRow
      className={cn(
        'px-2 h-7 rounded-full text-xs gap-1 grow-0',
        STATUS_COLOR[job.status].text,
        STATUS_COLOR[job.status].bg
      )}
      title={job.status === 'error' ? job.errorMessage : undefined}
    >
      {job.status === 'started' && (
        <SpinningIcon>
          <RefreshCw size={14} strokeWidth={2} className="text-amber-500" />
        </SpinningIcon>
      )}

      {job.status === 'completed' && (
        <span className="aspect-square rounded-full bg-emerald-500 text-white p-0.5 ">
          <Check size={12} strokeWidth={3} />
        </span>
      )}
      {capitalCase(job.status)}
    </VCenterRow>
  )
}

export function PreFetchedLink({ jobFile }: { jobFile: IJobFile }) {
  const { getJobFileUrl } = useJobs()

  const [url, setUrl] = useState<ISignedUrl | null>(null)

  // Track expiration and in-flight promises without triggering re-renders

  const fetchPromiseRef = useRef(null)

  // Clean async/await function for the network request
  async function fetchPresignedUrl() {
    //setIsLoading(true)
    try {
      const url = await getJobFileUrl(jobFile)
      setUrl(url)

      return url
    } finally {
      //setIsLoading(false)
      fetchPromiseRef.current = null
    }

    return null
  }

  // Deduplicates concurrent hover + click calls
  async function getValidUrl() {
    const isStillValid =
      url !== null && Date.now() < new Date(url.expiresAt).getTime()

    if (isStillValid) {
      return url
    }

    if (!fetchPromiseRef.current) {
      fetchPromiseRef.current = fetchPresignedUrl()
    }

    return await fetchPromiseRef.current
  }

  async function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    const isStillValid =
      url !== null && Date.now() < new Date(url.expiresAt).getTime()
    if (isStillValid) {
      return
    }

    e.preventDefault()
    try {
      const freshUrl = await getValidUrl()
      window.location.href = freshUrl.url
    } catch (err) {
      console.error('Error opening presigned link:', err)
    }
  }

  console.log(jobFile)

  return (
    <BaseLink
      href={url?.url ?? '#'}
      onClick={handleClick}

      rel="noopener noreferrer"
      data-underline="hover"
    >
      {jobFile.file.filename}
    </BaseLink>
  )
}

export function SummaryCards({ jobs }: { jobs: IJob[] }) {
  return (
    <div className="grid grid-cols-3 gap-4 w-full">
      <RunningCard jobs={jobs} />
      <CompletedTodayCard jobs={jobs} />
      <FilesProcessedCard jobs={jobs} />
    </div>
  )
}

export function RunningCard({ jobs }: { jobs: IJob[] }) {
  const runningJobs = useMemo(
    () => jobs.filter((job) => job.status === 'started'),
    [jobs]
  )
  return (
    <JobCard>
      <h3 className="text-sm tracking-tight">Active Running</h3>
      <span className="text-2xl font-semibold">{runningJobs.length}</span>
    </JobCard>
  )
}

export function FilesProcessedCard({ jobs }: { jobs: IJob[] }) {
  const filesProcessed = useMemo(
    () =>
      jobs.reduce((acc, job) => {
        if (job.status === 'completed') {
          acc += job.jobFiles.length
        }
        return acc
      }, 0),
    [jobs]
  )
  return (
    <JobCard>
      <h3 className="text-sm tracking-tight">Files Processed</h3>
      <span className="text-2xl font-semibold">{filesProcessed}</span>
    </JobCard>
  )
}

export function CompletedTodayCard({ jobs }: { jobs: IJob[] }) {
  const completedTodayJobs = useMemo(
    () =>
      jobs.filter((job) => {
        const today = new Date()
        const createdAt = new Date(job.createdAt)
        return (
          job.status === 'completed' &&
          createdAt.getFullYear() === today.getFullYear() &&
          createdAt.getMonth() === today.getMonth() &&
          createdAt.getDate() === today.getDate()
        )
      }),
    [jobs]
  )
  return (
    <JobCard>
      <h3 className="text-sm tracking-tight">Completed Today</h3>
      <span className="text-2xl font-semibold">
        {completedTodayJobs.length}
      </span>
    </JobCard>
  )
}

export function JobCard({
  className,
  children,
  ...props
}: ComponentProps<typeof BaseCol>) {
  return (
    <BaseCol
      {...props}
      className={cn(
        'p-3 border border-border/70 rounded-xl bg-background hover:shadow-md trans-shadow',
        className
      )}
    >
      {children}
    </BaseCol>
  )
}

export function JobsDashboardQueryPage() {
  return (
    <ClientLayout>
      <JobsDashboardPage />
    </ClientLayout>
  )
}
