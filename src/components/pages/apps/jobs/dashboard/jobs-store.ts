import { useEdbAuth } from '@/components/edb/auth/edb-auth'
import {
  API_CRISPR_JOBS,
  API_LIST_JOB_FILES_URL,
  API_LIST_JOBS_URL,
  API_TEST_JOBS,
} from '@/components/edb/edb'
import { IRecordStats } from '@/interfaces/database'
import { httpFetch } from '@/lib/http/http-fetch'
import { bearerHeaders } from '@/lib/http/urls'
import { useQuery } from '@tanstack/react-query'

export type JobFileRole = 'input' | 'output'
export type JobStatus =
  'submitted' | 'dispatched' | 'running' | 'completed' | 'error' | 'canceled'

export type JobType = 'crispr' | 'test'

export const JOB_TYPE_COLORS: Record<JobType, string> = {
  crispr: 'bg-blue-200',
  test: 'bg-gray-200',
}

export interface IJobFile {
  id: string
  // whether the file is an input or output
  role: JobFileRole
  filename: string
  objectKey?: string
  createdAt: string
  updatedAt: string
}

export interface IJob {
  id: string
  name?: string
  type: string
  bucket?: string
  files?: IJobFile[]
  status: JobStatus
  createdAt: string
  updatedAt: string
}

export interface IJobSearchResults {
  jobs: IJob[]
  stats: IRecordStats
}

export interface IPreSignedUrl {
  url: string
  expiresAt: string
}

export function useJobs() {
  const { fetchAccessToken } = useEdbAuth()

  // function useJobCountQuery() {
  //   return useQuery({
  //     queryKey: ['job-count'],
  //     queryFn: async () => {
  //       try {
  //         const accessToken = await fetchAccessToken()

  //         if (!accessToken) {
  //           return undefined
  //         }

  //         const res = await httpFetch.getJson<{ data: IRecordStats }>(
  //           API_JOB_COUNT_URL,
  //           {
  //             headers: bearerHeaders(accessToken),
  //           }
  //         )

  //         return res.data
  //       } catch (e) {
  //         console.error('gene search error', e)
  //         throw e
  //       }
  //     },
  //   })
  // }

  function useJobsQuery() {
    return useQuery({
      queryKey: ['jobs'],
      queryFn: async () => {
        try {
          const accessToken = await fetchAccessToken()

          if (!accessToken) {
            return null
          }

          const res = await httpFetch.getJson<{ data: IJobSearchResults }>(
            API_LIST_JOBS_URL,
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

  //const { data: jobCount, refetch: refetchJobCount } = useJobCountQuery()
  const { data: jobSearchResults, refetch: refetchJobs } = useJobsQuery()

  async function getJobFileUrl(
    file: IJobFile
  ): Promise<IPreSignedUrl | undefined> {
    const accessToken = await fetchAccessToken()

    if (!accessToken) {
      return
    }

    const res = await httpFetch.getJson<{
      data: IPreSignedUrl
    }>(API_LIST_JOB_FILES_URL + '/' + file.id + '/download', {
      headers: bearerHeaders(accessToken),
    })

    const downloadUrl = res.data
    return downloadUrl
  }

  async function submitTestJob(name: string, file: File): Promise<IJob> {
    const formData = new FormData()
    formData.append('name', name)
    formData.append('file', file)

    const accessToken = await fetchAccessToken()

    const res = await httpFetch.postJson<{ data: IJob }>(API_TEST_JOBS, {
      headers: bearerHeaders(accessToken),
      body: formData,
    })

    return res.data
  }

  async function submitCrisprJob(name: string, file: File): Promise<IJob> {
    const formData = new FormData()
    formData.append('name', name)
    formData.append('file', file)
    formData.append('type', 'crispr')

    const accessToken = await fetchAccessToken()

    const res = await httpFetch.postJson<{ data: IJob }>(API_CRISPR_JOBS, {
      headers: bearerHeaders(accessToken),
      body: formData,
    })

    return res.data
  }

  return {
    //jobCount,
    //refetchJobCount,
    jobSearchResults,
    refetchJobs,
    getJobFileUrl,
    submitTestJob,
    submitCrisprJob,
  }
}
