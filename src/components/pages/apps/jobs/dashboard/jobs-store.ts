import { useEdbAuth } from '@/components/edb/auth/edb-auth'
import {
  API_CRISPR_JOBS_URL,
  API_JOBS_URL,
  API_LIST_JOB_FILES_URL,
  API_TEST_JOBS_URL,
} from '@/components/edb/edb'
import { IDBEntity, IRecordStats } from '@/interfaces/database'
import { httpFetch } from '@/lib/http/http-fetch'
import { bearerHeaders } from '@/lib/http/urls'
import { useQuery } from '@tanstack/react-query'

export type JobFileRole = 'input' | 'output'
export type JobStatus =
  | 'submitted'
  | 'dispatched'
  | 'started'
  | 'completed'
  | 'error'
  | 'canceled'
  | 'failed'

export type JobType = 'crispr' | 'test'

export const JOB_TYPE_COLORS: Record<JobType, string> = {
  crispr: 'bg-blue-200',
  test: 'bg-gray-200',
}

export interface IUser extends IDBEntity {
  email?: string
}

export interface IFile extends IDBEntity {
  user?: { id: string }
  filename: string
  contentType: string
  bytes: number
  s3Object?: IS3Object
}

export interface IS3Object extends IDBEntity {
  user?: string
  bucket?: string
  objectKey?: string
}

export interface IJobFile extends IDBEntity {
  // whether the file is an input or output
  role: JobFileRole

  file: IFile
}

export interface IJob {
  id: string
  name?: string
  type: string
  user?: IUser
  jobFiles?: IJobFile[]
  status: JobStatus
  clientIP?: string
  userAgent?: string
  errorMessage?: string
  createdAt: string
  updatedAt: string
}

export interface IJobSearchResults {
  jobs: IJob[]
  stats: IRecordStats
}

export interface ISignedUrl {
  url: string
  expiresAt?: string
  text?: string
}

export function useJobs() {
  const { fetchAccessToken } = useEdbAuth()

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
            API_JOBS_URL,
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
  ): Promise<ISignedUrl | undefined> {
    const accessToken = await fetchAccessToken()

    if (!accessToken) {
      return
    }

    const res = await httpFetch.getJson<{
      data: ISignedUrl
    }>(API_LIST_JOB_FILES_URL + '/' + file.id + '/download', {
      headers: bearerHeaders(accessToken),
    })

    const downloadUrl = res.data
    return downloadUrl
  }

  async function deleteJob(id: string) {
    const accessToken = await fetchAccessToken()

    await httpFetch.delete(API_JOBS_URL + '/' + id, {
      headers: bearerHeaders(accessToken),
    })

    refetchJobs()
  }

  async function deleteJobs(ids: string[]) {
    const accessToken = await fetchAccessToken()

    await httpFetch.delete(API_JOBS_URL, {
      headers: bearerHeaders(accessToken),
      body: JSON.stringify({ ids }),
    })

    refetchJobs()
  }

  async function submitTestJob(name: string, file: File): Promise<IJob> {
    const formData = new FormData()
    formData.append('name', name)
    formData.append('file', file)

    const accessToken = await fetchAccessToken()

    const res = await httpFetch.postJson<{ data: IJob }>(API_TEST_JOBS_URL, {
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

    const res = await httpFetch.postJson<{ data: IJob }>(API_CRISPR_JOBS_URL, {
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
    deleteJob,
    deleteJobs,
    getJobFileUrl,
    submitTestJob,
    submitCrisprJob,
  }
}
