import { TrashIcon } from '@/components/icons/trash-icon'
import { VCenterRow } from '@/components/layout/v-center-row'
import {
  columnResizingFeature,
  columnSizingFeature,
  createColumnHelper,
  tableFeatures,
} from '@tanstack/react-table'
import { format } from 'date-fns'
import { RotateCw } from 'lucide-react'

import { StatusBadge } from '../../../jobs/dashboard/job-cards'
import { IJob } from '../../../jobs/dashboard/jobs-store'
import { ResizeTable } from '../../../jobs/dashboard/resize-table'

const features = tableFeatures({ columnResizingFeature, columnSizingFeature })

const columnHelper = createColumnHelper<typeof features, IJob>()

export function JobsTable({
  jobs,
  deleteJob,
  retryJob,
}: {
  jobs: IJob[]
  deleteJob: (id: string) => Promise<void>
  retryJob: (id: string) => Promise<void>
}) {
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
      cell: (info) => info.getValue()?.id ?? 'Anonymous',
    }),
    columnHelper.accessor('user', {
      id: 'user-email',
      // enableResizing: false, // prevent this column from being resized
      // size: 180, minSize: 80, maxSize: 400, // override sizing defaults for this column
      header: 'User Email',
      cell: (info) => info.getValue()?.email,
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
                    retryJob(row.original.id)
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

    columnHelper.accessor('created', {
      // enableResizing: false, // prevent this column from being resized
      // size: 180, minSize: 80, maxSize: 400, // override sizing defaults for this column
      header: 'Created',
      cell: (info) => format(new Date(info.getValue()), 'yyyy-MM-dd HH:mm:ss'),
    }),
    columnHelper.display({
      id: 'updated', // Required since there is no accessor key
      header: 'Updated', // Optional (can also be () => null if you want a blank header)

      cell: ({ row }) => (
        <VCenterRow className="gap-x-1">
          <span>
            {format(new Date(row.original.updated), 'yyyy-MM-dd HH:mm:ss')}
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
    columnHelper.accessor('client', {
      id: 'client-ip',
      // enableResizing: false, // prevent this column from being resized
      // size: 180, minSize: 80, maxSize: 400, // override sizing defaults for this column
      header: 'IP Address',
      cell: (info) => info.getValue()?.ip,
    }),
    columnHelper.accessor('client', {
      id: 'user-agent',
      // enableResizing: false, // prevent this column from being resized
      // size: 180, minSize: 80, maxSize: 400, // override sizing defaults for this column
      header: 'User Agent',
      cell: (info) => info.getValue()?.agent,
    }),
    columnHelper.accessor('error', {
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
