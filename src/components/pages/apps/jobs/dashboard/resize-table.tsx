import { ExtScrollCard } from '@/components/ext-scroll-card/ext-scroll-card'
import { present } from '@/lib/dom-utils'
import { cn } from '@/lib/shadcn-utils'
import type {
  ColumnResizeDirection,
  ColumnResizeMode,
} from '@tanstack/react-table'
import {
  columnResizingFeature,
  columnSizingFeature,
  tableFeatures,
  useTable,
} from '@tanstack/react-table'
import React from 'react'
import styles from './resize-table.module.css'

const features = tableFeatures({ columnResizingFeature, columnSizingFeature })

export function ResizeTable<T>({
  data,
  columns,
  className,
}: {
  data: T[]
  columns: any
  className?: string
}) {
  const [columnResizeMode] = React.useState<ColumnResizeMode>('onChange')

  const [columnResizeDirection] = React.useState<ColumnResizeDirection>('ltr')

  const table = useTable(
    {
      features,
      columns,
      data,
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
    <ExtScrollCard className={cn(styles.resizeTable, className)}>
      {/* Add right margin so that right most grab handle is not clipped. */}
      <table style={{ width: table.getCenterTotalSize() }} className="mr-2">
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
                  className="relative z-0"
                >
                  {header.isPlaceholder ? null : (
                    <table.FlexRender header={header} />
                  )}

                  <div
                    id="drag-handle"
                    onDoubleClick={() => header.column.resetSize()}
                    onMouseDown={header.getResizeHandler()}
                    onTouchStart={header.getResizeHandler()}
                    data-is-resizing={present(header.column.getIsResizing())}
                    className={cn(
                      'absolute group z-10 right-[-5px] w-[9px] top-0.5 bottom-0.5 cursor-col-resize',
                      'touch-none select-none',
                      table.options.columnResizeDirection,
                      header.column.getIsResizing() && 'cursor-col-resize'
                    )}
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
                  >
                    <span className="absolute z-0 left-1/2 w-px -translate-x-1/2 border-l border-border h-full" />
                    {/* Show a thicker handle on hover and while resizing. */}
                    <span className="absolute z-10 left-1/2 w-full -translate-x-1/2 bg-background rounded-full border border-foreground/50 h-full opacity-0 group-hover:opacity-100 group-data-is-resizing:opacity-100" />
                  </div>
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
    </ExtScrollCard>
  )
}
