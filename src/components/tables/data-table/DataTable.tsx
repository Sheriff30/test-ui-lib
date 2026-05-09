import { flexRender, type Row, type Table as TanstackTable } from '@tanstack/react-table';
import type { ComponentProps, ReactNode } from 'react';

import { Conditional } from '@components/shared';
import { Table } from '@components/ui';
import { cn, getCommonPinningStyles } from '@utils';

import { DataTablePagination } from '@components/tables/data-table-pagination';

type DataTableProps<TData> = ComponentProps<'div'> & {
  table: TanstackTable<TData>;
  actionBar?: ReactNode;
  isLoading?: boolean;
  withPagination?: boolean;
  getRowClassName?: (row: Row<TData>) => string;
  onRowClick?: (row: TData) => void;
};

function DataTable<TData>({
  table,
  actionBar,
  children,
  className,
  getRowClassName,
  isLoading,
  onRowClick,
  withPagination = true,
  ...props
}: DataTableProps<TData>) {
  const colSpan = table.getAllColumns().length;
  const rows = table.getRowModel().rows;
  const hasRows = rows.length > 0;

  return (
    <div
      className={cn('flex w-full flex-col overflow-auto', className)}
      {...props}
    >
      <div className="border-border bg-card overflow-hidden rounded-xl border px-4 shadow-sm">
        {children}
        <div className="relative overflow-x-auto overflow-y-hidden">
          <Table>
            <Table.Header>
              {table.getHeaderGroups().map((headerGroup) => (
                <Table.Row key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <Table.Head
                      key={header.id}
                      colSpan={header.colSpan}
                      style={{ ...getCommonPinningStyles({ column: header.column }) }}
                      className="font-bold"
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext(),
                          )}
                    </Table.Head>
                  ))}
                </Table.Row>
              ))}
            </Table.Header>
            <Table.Body>
              <Table.Loader isLoading={isLoading} colSpan={colSpan} rows={10} />
              <Table.Empty colSpan={colSpan} when={!hasRows && !isLoading} />
              <Conditional.If condition={hasRows && !isLoading}>
                {rows.map((row) => (
                  <Table.Row
                    key={row.id}
                    data-state={row.getIsSelected() ? 'selected' : undefined}
                    className={cn(
                      onRowClick && 'hover:bg-muted/50 cursor-pointer',
                      getRowClassName?.(row) ?? '',
                    )}
                    onClick={
                      onRowClick ? () => onRowClick(row.original) : undefined
                    }
                    role={onRowClick ? 'button' : undefined}
                    tabIndex={onRowClick ? 0 : undefined}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <Table.Cell
                        key={cell.id}
                        style={{ ...getCommonPinningStyles({ column: cell.column }) }}
                      >
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </Table.Cell>
                    ))}
                  </Table.Row>
                ))}
              </Conditional.If>
            </Table.Body>
          </Table>
        </div>
        {withPagination && <DataTablePagination table={table} />}
      </div>
      <Conditional.If
        condition={
          Boolean(actionBar) &&
          table.getFilteredSelectedRowModel().rows.length > 0
        }
      >
        <div className="mt-2.5">{actionBar}</div>
      </Conditional.If>
    </div>
  );
}

export default DataTable;
