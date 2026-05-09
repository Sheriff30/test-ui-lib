import {
  getCoreRowModel,
  getFacetedMinMaxValues,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type ColumnFiltersState,
  type PaginationState,
  type RowSelectionState,
  type SortingState,
  type Table,
  type VisibilityState,
  type Updater,
} from '@tanstack/react-table';
import { useState } from 'react';

type UseDataTableOptions<TData> = {
  columns: ColumnDef<TData, unknown>[];
  data: TData[];
  pageCount: number;
  state?: {
    pagination?: PaginationState;
    sorting?: SortingState;
    columnFilters?: ColumnFiltersState;
    globalFilter?: string;
    rowSelection?: RowSelectionState;
    columnVisibility?: VisibilityState;
  };
  onPaginationChange?: (updater: Updater<PaginationState>) => void;
  onSortingChange?: (updater: Updater<SortingState>) => void;
  onColumnFiltersChange?: (updater: Updater<ColumnFiltersState>) => void;
  onGlobalFilterChange?: (value: string | undefined) => void;
  enableRowSelection?: boolean;
  getRowId?: (row: TData, index: number) => string;
};

export function useDataTable<TData>({
  columns,
  data,
  pageCount,
  state,
  onPaginationChange,
  onSortingChange,
  onColumnFiltersChange,
  onGlobalFilterChange,
  enableRowSelection = true,
  getRowId,
}: UseDataTableOptions<TData>): { table: Table<TData> } {
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});

  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable<TData>({
    data,
    columns,
    pageCount,
    state: {
      pagination: state?.pagination,
      sorting: state?.sorting,
      columnFilters: state?.columnFilters,
      globalFilter: state?.globalFilter,
      rowSelection: state?.rowSelection ?? rowSelection,
      columnVisibility: state?.columnVisibility ?? columnVisibility,
    },
    enableRowSelection,
    enableGlobalFilter: true,
    manualPagination: true,
    manualSorting: true,
    manualFiltering: true,
    defaultColumn: { enableColumnFilter: false },
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
    getFacetedMinMaxValues: getFacetedMinMaxValues(),
    onPaginationChange,
    onSortingChange,
    onColumnFiltersChange,
    onGlobalFilterChange: onGlobalFilterChange
      ? (updater) => {
          const next =
            typeof updater === 'function'
              ? (updater as (value: string | undefined) => string | undefined)(
                  state?.globalFilter,
                )
              : (updater as string | undefined);
          onGlobalFilterChange(next);
        }
      : undefined,
    onRowSelectionChange: setRowSelection,
    onColumnVisibilityChange: setColumnVisibility,
    getRowId,
  });

  return { table };
}
