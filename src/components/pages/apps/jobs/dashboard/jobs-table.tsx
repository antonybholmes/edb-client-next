import { TrashIcon } from '@/components/icons/trash-icon'
import { BaseCol } from '@/components/layout/base-col'
import { VCenterRow } from '@/components/layout/v-center-row'
import { cn } from '@/lib/shadcn-utils'
import type {
  ColumnResizeDirection,
  ColumnResizeMode,
} from '@tanstack/react-table'
import {
  columnResizingFeature,
  columnSizingFeature,
  createColumnHelper,
  tableFeatures,
  useTable,
} from '@tanstack/react-table'
import { format } from 'date-fns'
import React from 'react'
import { StatusBadge } from './jobs-dashboard-page'
import { IJob, useJobs } from './jobs-store'
import styles from './jobs-table.module.css'

const features = tableFeatures({ columnResizingFeature, columnSizingFeature })

const columnHelper = createColumnHelper<typeof features, IJob>()

export function JobsTable({ jobs }: { jobs: IJob[] }) {
  const { deleteJob } = useJobs() // Assuming useJobs is a custom hook that provides deleteJob function
  const [columnResizeMode] = React.useState<ColumnResizeMode>('onChange')

  const [columnResizeDirection] = React.useState<ColumnResizeDirection>('ltr')

  const columns = columnHelper.columns([
    columnHelper.accessor('id', {
      // enableResizing: false, // prevent this column from being resized
      // size: 180, minSize: 80, maxSize: 400, // override sizing defaults for this column
      header: 'ID',
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor('name', {
      // enableResizing: false, // prevent this column from being resized
      // size: 180, minSize: 80, maxSize: 400, // override sizing defaults for this column
      header: 'Name',
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor('createdAt', {
      // enableResizing: false, // prevent this column from being resized
      // size: 180, minSize: 80, maxSize: 400, // override sizing defaults for this column
      header: 'Created',
      cell: (info) => format(new Date(info.getValue()), 'yyyy-MM-dd HH:mm:ss'),
    }),
    columnHelper.accessor('updatedAt', {
      header: 'Updated',
      cell: (info) => format(new Date(info.getValue()), 'yyyy-MM-dd HH:mm:ss'),
    }),

    columnHelper.display({
      id: 'status', // Required since there is no accessor key
      header: 'Status', // Optional (can also be () => null if you want a blank header)
      cell: ({ row }) => (
        <VCenterRow className="gap-x-2">
          <StatusBadge job={row.original} />
        </VCenterRow>
      ),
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

  const table = useTable(
    {
      features,
      columns,
      data: jobs,
      columnResizeMode,
      columnResizeDirection,
      // initialState: { columnSizing: { firstName: 200 } }, // set column sizes on first render
      // atoms: { columnResizing: columnResizingAtom }, // preferred: own transient resize state with an external atom
      // state: { columnResizing }, // classic controlled state; pair with onColumnResizingChange
      // onColumnResizingChange: setColumnResizing,
      // enableColumnResizing: false, // disable resizing for every column; default true
      debugTable: true,
      debugHeaders: true,
      debugColumns: true,
    },
    (state) => state // default selector
  )

  return (
    <BaseCol
      className={cn(
        'bg-background border border-border/70 rounded-xl relative grow overflow-auto p-2',
        styles.jobsTable
      )}
    >
      <table className="absolute" style={{ width: table.getCenterTotalSize() }}>
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  colSpan={header.colSpan}
                  style={{
                    width: header.getSize(),
                  }}
                  className="relative   z-0"
                >
                  {header.isPlaceholder ? null : (
                    <table.FlexRender header={header} />
                  )}
                  <div
                    onDoubleClick={() => header.column.resetSize()}
                    onMouseDown={header.getResizeHandler()}
                    onTouchStart={header.getResizeHandler()}
                    className={`absolute z-10 -right-0.5 top-0 h-full cursor-col-resize touch-none select-none w-1 bg-background rounded-full border border-foreground opacity-0 hover:opacity-100 ${
                      table.options.columnResizeDirection
                    } ${header.column.getIsResizing() ? 'opacity-100 cursor-col-resize' : ''}`}
                    style={{
                      transform:
                        columnResizeMode === 'onEnd' &&
                        header.column.getIsResizing()
                          ? `translateX(${
                              (table.options.columnResizeDirection === 'rtl'
                                ? -1
                                : 1) *
                              (table.state.columnResizing.deltaOffset ?? 0)
                            }px)`
                          : '',
                    }}
                  />
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id}>
              {row.getAllCells().map((cell) => (
                <td
                  key={cell.id}
                  style={{
                    width: cell.column.getSize(),
                  }}
                >
                  <table.FlexRender cell={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </BaseCol>
  )
}
