import { Search, X } from 'lucide-react';
import type { Column, Table } from '@tanstack/react-table';
import { useEffect, useMemo, useState } from 'react';

import { Button, Input } from '@components/ui';
import { useDebounce } from '@hooks/shared';
import { cn } from '@utils';

import { DataTableFacetedFilter } from '@components/tables/data-table-faceted-filter';
import { DataTableDateFilter } from '@components/tables/data-table-date-filter';
import { DataTableSliderFilter } from '@components/tables/data-table-slider-filter';
import { DataTableViewOptions } from '@components/tables/data-table-view-options';

type DataTableToolbarProps<TData> = {
  table: Table<TData>;
  placeholder?: string;
  withGlobalFilter?: boolean;
  withViewOptions?: boolean;
  className?: string;
  children?: React.ReactNode;
};

function isFiltered<TData>(column: Column<TData, unknown>): boolean {
  const value = column.getFilterValue();
  const meta = column.columnDef.meta;
  if (meta?.mandatory) {
    return JSON.stringify(value) !== JSON.stringify(meta.defaultFilterValue);
  }
  return value !== undefined && value !== null && value !== '';
}

function DataTableToolbar<TData>({
  table,
  placeholder = 'Search…',
  withGlobalFilter = true,
  withViewOptions = true,
  className,
  children,
}: DataTableToolbarProps<TData>) {
  const [search, setSearch] = useState<string>(
    (table.getState().globalFilter as string | undefined) ?? '',
  );
  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    if (table.getState().globalFilter !== debouncedSearch) {
      table.setGlobalFilter(debouncedSearch || undefined);
    }
  }, [debouncedSearch, table]);

  const filterableColumns = useMemo(
    () => table.getAllColumns().filter((column) => column.getCanFilter()),
    [table],
  );

  const someFiltered =
    filterableColumns.some((column) => isFiltered(column)) ||
    Boolean(table.getState().globalFilter);

  const handleReset = () => {
    setSearch('');
    table.setGlobalFilter(undefined);
    table.resetColumnFilters();
    filterableColumns.forEach((column) => {
      const meta = column.columnDef.meta;
      if (meta?.mandatory && meta.defaultFilterValue !== undefined) {
        column.setFilterValue(meta.defaultFilterValue);
      }
    });
  };

  return (
    <div
      className={cn(
        'flex flex-wrap items-center gap-2 py-3',
        className,
      )}
    >
      {withGlobalFilter && (
        <div className="relative">
          <Search className="text-muted-foreground absolute start-2 top-1/2 size-4 -translate-y-1/2" />
          <Input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={placeholder}
            className="h-8 w-[220px] ps-8"
          />
        </div>
      )}

      {filterableColumns.map((column) => {
        const meta = column.columnDef.meta;
        const variant = meta?.variant;
        const title = meta?.label ?? column.id;

        if (variant === 'select') {
          return (
            <DataTableFacetedFilter
              key={column.id}
              column={column}
              title={title}
              options={meta?.options ?? []}
              multiple={false}
            />
          );
        }
        if (variant === 'multiSelect') {
          return (
            <DataTableFacetedFilter
              key={column.id}
              column={column}
              title={title}
              options={meta?.options ?? []}
            />
          );
        }
        if (variant === 'date') {
          return (
            <DataTableDateFilter
              key={column.id}
              column={column}
              title={title}
              multiple={false}
            />
          );
        }
        if (variant === 'dateRange') {
          return (
            <DataTableDateFilter
              key={column.id}
              column={column}
              title={title}
              multiple
            />
          );
        }
        if (variant === 'range' || variant === 'number') {
          return (
            <DataTableSliderFilter
              key={column.id}
              column={column}
              title={title}
              range={meta?.range}
              unit={meta?.unit}
            />
          );
        }
        return null;
      })}

      {someFiltered && (
        <Button
          variant="ghost"
          size="sm"
          onClick={handleReset}
          className="h-8"
        >
          Reset
          <X className="ms-2 size-4" />
        </Button>
      )}

      {children}

      {withViewOptions && (
        <div className="ms-auto">
          <DataTableViewOptions table={table} />
        </div>
      )}
    </div>
  );
}

export default DataTableToolbar;
