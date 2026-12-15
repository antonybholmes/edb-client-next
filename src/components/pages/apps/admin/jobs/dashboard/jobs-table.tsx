import { useEdbAuth } from '@/components/edb/auth/edb-auth'
import { API_ADMIN_JOBS_URL } from '@/components/edb/edb'
import { TrashIcon } from '@/components/icons/trash-icon'
import { VCenterRow } from '@/components/layout/v-center-row'
import { httpFetch } from '@/lib/http/http-fetch'
import { bearerHeaders } from '@/lib/http/urls'
import {
  columnResizingFeature,
  columnSizingFeature,
  createColumnHelper,
  tableFeatures,
} from '@tanstack/react-table'
import { format } from 'date-fns'
import { RotateCw } from 'lucide-react'
import { StatusBadge } from '../../../jobs/dashboard/jobs-dashboard-page'
import { IJob, useJobs } from '../../../jobs/dashboard/jobs-store'
import { ResizeTable } from '../../../jobs/dashboard/resize-table'

const features = tableFeatures({ columnResizingFeature, columnSizingFeature })

const columnHelper = createColumnHelper<typeof features, IJob>()

export function JobsTable({ jobs }: { jobs: IJob[] }) {
  const { fetchAccessToken } = useEdbAuth()

  const { deleteJob, refetchJobs } = useJobs() // Assuming useJobs is a custom hook that provides deleteJob function

  const columns = columnHelper.columns([
    columnHelper.accessor('id', {
      // enableResizing: false, // prevent this column from being resized
      // size: 180, minSize: 80, maxSize: 400, // override sizing defaults for this column
      header: 'ID',
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor('user', {
      id: 'user-id',
      // enableResizing: false, // prevent this column from being resized
      // size: 180, minSize: 80, maxSize: 400, // override sizing defaults for this column
      header: 'User ID',
      cell: (info) => info.getValue()?.id,
    }),
    columnHelper.accessor('user', {
      id: 'user-email',
      // enableResizing: false, // prevent this column from being resized
      // size: 180, minSize: 80, maxSize: 400, // override sizing defaults for this column
      header: 'User Email',
      cell: (info) => info.getValue()?.email,
    }),
    columnHelper.accessor('user', {
      id: 'user-indentity',
      // enableResizing: false, // prevent this column from being resized
      // size: 180, minSize: 80, maxSize: 400, // override sizing defaults for this column
      header: 'Identity',
      cell: (info) => (info.getValue() ? 'authenticated' : 'anonymous'),
    }),
    columnHelper.accessor('name', {
      // enableResizing: false, // prevent this column from being resized
      // size: 180, minSize: 80, maxSize: 400, // override sizing defaults for this column
      header: 'Name',
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor('type', {
      // enableResizing: false, // prevent this column from being resized
      // size: 180, minSize: 80, maxSize: 400, // override sizing defaults for this column
      header: 'Type',
      cell: (info) => info.getValue(),
    }),
    columnHelper.display({
      id: 'status', // Required since there is no accessor key
      header: 'Status', // Optional (can also be () => null if you want a blank header)
      cell: ({ row }) => (
        <VCenterRow className="gap-x-2">
          <StatusBadge job={row.original} />
          {(row.original.status === 'error' ||
            row.original.status === 'completed') &&
            row.original.user && (
              <button
                onClick={async () => {
                  try {
                    const accessToken = await fetchAccessToken()

                    if (!accessToken) {
                      return null
                    }

                    httpFetch.post(
                      `${API_ADMIN_JOBS_URL}/${row.original.id}/retry`,
                      {
                        headers: bearerHeaders(accessToken),
                      }
                    )

                    refetchJobs()
                  } catch (e) {
                    console.error('retry job error', e)
                  }
                }}
                aria-label="Retry Job"
                title="Retry Job"
              >
                <RotateCw size={16} />
              </button>
            )}
        </VCenterRow>
      ),
    }),

    columnHelper.accessor('createdAt', {
      // enableResizing: false, // prevent this column from being resized
      // size: 180, minSize: 80, maxSize: 400, // override sizing defaults for this column
      header: 'Created',
      cell: (info) => format(new Date(info.getValue()), 'yyyy-MM-dd HH:mm:ss'),
    }),
    columnHelper.display({
      id: 'updatedAt', // Required since there is no accessor key
      header: 'Updated', // Optional (can also be () => null if you want a blank header)

      cell: ({ row }) => (
        <VCenterRow className="gap-x-1">
          <span>
            {format(new Date(row.original.updatedAt), 'yyyy-MM-dd HH:mm:ss')}
          </span>
          {row.original.retryCount && (
            <span
              title="Retry Count"
              className="rounded-full bg-destructive font-semibold text-white aspect-square w-4 h-4 shrink-0 inline-flex items-center justify-center text-xs"
            >
              {row.original.retryCount}
            </span>
          )}
        </VCenterRow>
      ),
    }),
    columnHelper.accessor('clientIP', {
      // enableResizing: false, // prevent this column from being resized
      // size: 180, minSize: 80, maxSize: 400, // override sizing defaults for this column
      header: 'IP Address',
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor('userAgent', {
      // enableResizing: false, // prevent this column from being resized
      // size: 180, minSize: 80, maxSize: 400, // override sizing defaults for this column
      header: 'User Agent',
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor('errorMessage', {
      // enableResizing: false, // prevent this column from being resized
      // size: 180, minSize: 80, maxSize: 400, // override sizing defaults for this column
      header: 'Error Message',
      cell: (info) => info.getValue(),
    }),
    columnHelper.display({
      id: 'actions', // Required since there is no accessor key
      header: 'Actions', // Optional (can also be () => null if you want a blank header)
      cell: ({ row }) => (
        <VCenterRow className="gap-x-2 justify-end">
          <button onClick={() => deleteJob(row.original.id)}>
            <TrashIcon />
          </button>
        </VCenterRow>
      ),
    }),
    // columnHelper.group({
    //   header: 'Info',
    //   footer: (props) => props.column.id,
    //   columns: columnHelper.columns([
    //     columnHelper.accessor('age', {
    //       header: () => 'Age',
    //       footer: (props) => props.column.id,
    //     }),
    //     columnHelper.group({
    //       header: 'More Info',
    //       columns: columnHelper.columns([
    //         columnHelper.accessor('visits', {
    //           header: () => <span>Visits</span>,
    //           footer: (props) => props.column.id,
    //         }),
    //         columnHelper.accessor('status', {
    //           header: 'Status',
    //           footer: (props) => props.column.id,
    //         }),
    //         columnHelper.accessor('progress', {
    //           header: 'Profile Progress',
    //           footer: (props) => props.column.id,
    //         }),
    //       ]),
    //     }),
    //   ]),
    // }),
  ])

  return <ResizeTable data={jobs} columns={columns} />
}
