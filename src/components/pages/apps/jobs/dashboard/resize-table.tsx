import { BaseCol } from '@/components/layout/base-col'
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
    <BaseCol
      className={cn(
        'bg-background border border-border/70 rounded-xl relative   grow overflow-auto p-2',
        styles.resizeTable,
        className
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
