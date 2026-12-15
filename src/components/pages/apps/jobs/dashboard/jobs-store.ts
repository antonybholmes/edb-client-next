import { useEdbAuth } from '@/components/edb/auth/edb-auth'
import {
  API_ADMIN_JOBS_URL,
  API_CRISPR_JOBS_URL,
  API_JOBS_URL,
  API_LIST_JOB_FILES_URL,
  API_TEST_JOBS_URL,
} from '@/components/edb/edb'
import { IDBEntity, IRecordStats } from '@/interfaces/database'
import { httpFetch } from '@/lib/http/http-fetch'
import { QueryBuilder } from '@/lib/http/query'
import { bearerHeaders } from '@/lib/http/urls'
import { useQuery } from '@tanstack/react-query'

export type JobFileRole = 'input' | 'output'
export type JobStatus =
  'submitted' | 'dispatched' | 'started' | 'completed' | 'error' | 'canceled'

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
  retryCount?: number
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

export function useJobsQuery(
  opts: {
    userIds?: string[]
    types?: JobType[]
    page?: number
    pageSize?: number
    adminMode?: boolean
  } = {}
) {
  const { fetchAccessToken } = useEdbAuth()

  const {
    userIds = [],
    types = [],
    page = 1,
    pageSize = 20,
    adminMode = false,
  } = opts

  const { data: jobSearchResults, refetch: refreshJobs } = useQuery({
    queryKey: ['jobs', page, pageSize, types, userIds],
    queryFn: async () => {
      try {
        const accessToken = await fetchAccessToken()

        if (!accessToken) {
          return null
        }

        const params = new QueryBuilder()

        if (userIds.length > 0) {
          params.set('user_ids', userIds.join(','))
        }

        if (types.length > 0) {
          params.set('types', types.join(','))
        }

        params.set('page', page.toString())
        params.set('page_size', pageSize.toString())

        const url = adminMode
          ? `${API_ADMIN_JOBS_URL}?${params.toString()}`
          : `${API_JOBS_URL}?${params.toString()}`

        const res = await httpFetch.getJson<{ data: IJobSearchResults }>(url, {
          headers: bearerHeaders(accessToken),
        })

        return res.data
      } catch (e) {
        console.error('job search error', e)
        throw e
      }
    },
  })

  async function deleteJob(id: string) {
    const accessToken = await fetchAccessToken()

    await httpFetch.delete(API_JOBS_URL + '/' + id, {
      headers: bearerHeaders(accessToken),
    })

    refreshJobs()
  }

  async function deleteJobs(ids: string[]) {
    const accessToken = await fetchAccessToken()

    await httpFetch.delete(API_JOBS_URL, {
      headers: bearerHeaders(accessToken),
      body: JSON.stringify({ ids }),
    })

    refreshJobs()
  }

  async function retryJob(id: string) {
    const accessToken = await fetchAccessToken()

    if (!accessToken) {
      return null
    }

    httpFetch.post(`${API_ADMIN_JOBS_URL}/${id}/retry`, {
      headers: bearerHeaders(accessToken),
    })
    refreshJobs()
  }

  return { jobSearchResults, refreshJobs, deleteJob, deleteJobs, retryJob }
}

export function useJobs() {
  const { fetchAccessToken } = useEdbAuth()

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

    getJobFileUrl,
    submitTestJob,
    submitCrisprJob,
  }
}
