import { useEdbAuth } from '@/components/edb/auth/edb-auth'
import {
  API_JOB_COUNT_URL,
  API_LIST_JOB_FILES_URL,
  API_LIST_JOBS_URL,
} from '@/components/edb/edb'
import { IRecordStats } from '@/interfaces/database'
import { httpFetch } from '@/lib/http/http-fetch'
import { bearerHeaders } from '@/lib/http/urls'
import { useQuery } from '@tanstack/react-query'

export interface IJobFile {
  id: string
  type: string
  filename: string
  objectKey?: string
  createdAt: string
  updatedAt: string
}

export interface IJob {
  id: string
  type: string
  bucket?: string
  files?: IJobFile[]
  status: string
  createdAt: string
  updatedAt: string
}

export interface IPreSignedUrl {
  url: string
  expiresAt: string
}

export function useJobs() {
  const { fetchAccessToken } = useEdbAuth()

  function useJobCountQuery() {
    return useQuery({
      queryKey: ['job-count'],
      queryFn: async () => {
        try {
          const accessToken = await fetchAccessToken()

          if (!accessToken) {
            return undefined
          }

          const res = await httpFetch.getJson<{ data: IRecordStats }>(
            API_JOB_COUNT_URL,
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

  function useJobsQuery() {
    return useQuery({
      queryKey: ['jobs'],
      queryFn: async () => {
        try {
          const accessToken = await fetchAccessToken()

          if (!accessToken) {
            return []
          }

          const res = await httpFetch.getJson<{ data: IJob[] }>(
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

  const { data: jobCount } = useJobCountQuery()
  const { data: jobs } = useJobsQuery()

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

  return { jobCount, jobs, getJobFileUrl }
}
