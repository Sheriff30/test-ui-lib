import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from 'lucide-react';
import type { Table } from '@tanstack/react-table';
import { useEffect } from 'react';

import {
  Button,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@components/ui';
import { cn } from '@utils';

type DataTablePaginationProps<TData> = {
  table: Table<TData>;
  pageSizeOptions?: number[];
  className?: string;
};

const DEFAULT_PAGE_SIZES = [10, 20, 30, 40, 50];
const MAX_VISIBLE_PAGES = 5;

function DataTablePagination<TData>({
  table,
  pageSizeOptions = DEFAULT_PAGE_SIZES,
  className,
}: DataTablePaginationProps<TData>) {
  const pageIndex = table.getState().pagination.pageIndex;
  const pageSize = table.getState().pagination.pageSize;
  const pageCount = table.getPageCount();
  const totalRows = table.getRowCount();
  const columnFiltersJson = JSON.stringify(table.getState().columnFilters);

  useEffect(() => {
    if (pageIndex !== 0) table.setPageIndex(0);
  }, [columnFiltersJson]); // eslint-disable-line react-hooks/exhaustive-deps

  const start = totalRows === 0 ? 0 : pageIndex * pageSize + 1;
  const end = Math.min(start + pageSize - 1, totalRows);

  const windowStart = Math.max(
    0,
    Math.min(pageIndex - Math.floor(MAX_VISIBLE_PAGES / 2), pageCount - MAX_VISIBLE_PAGES),
  );
  const windowEnd = Math.min(pageCount, windowStart + MAX_VISIBLE_PAGES);
  const pages = Array.from({ length: Math.max(0, windowEnd - windowStart) }, (_, i) => windowStart + i);

  return (
    <div
      className={cn(
        'flex flex-col items-center justify-between gap-3 px-2 py-3 lg:flex-row',
        className,
      )}
    >
      <p className="text-muted-foreground text-sm">
        Showing {start}–{end} of {totalRows}
      </p>

      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="text-sm">Rows per page</span>
          <Select
            value={String(pageSize)}
            onValueChange={(value) => table.setPageSize(Number(value))}
          >
            <SelectTrigger size="sm" className="h-8 w-[72px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {pageSizeOptions.map((size) => (
                <SelectItem key={size} value={String(size)}>
                  {size}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-1">
          <Button
            variant="outline"
            size="icon-sm"
            onClick={() => table.setPageIndex(0)}
            disabled={!table.getCanPreviousPage()}
            aria-label="First page"
          >
            <ChevronsLeft className="size-4" />
          </Button>
          <Button
            variant="outline"
            size="icon-sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
            aria-label="Previous page"
          >
            <ChevronLeft className="size-4" />
          </Button>

          {pages.map((p) => (
            <Button
              key={p}
              variant={p === pageIndex ? 'default' : 'outline'}
              size="icon-sm"
              onClick={() => table.setPageIndex(p)}
              aria-current={p === pageIndex ? 'page' : undefined}
            >
              {p + 1}
            </Button>
          ))}

          <Button
            variant="outline"
            size="icon-sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
            aria-label="Next page"
          >
            <ChevronRight className="size-4" />
          </Button>
          <Button
            variant="outline"
            size="icon-sm"
            onClick={() => table.setPageIndex(pageCount - 1)}
            disabled={!table.getCanNextPage()}
            aria-label="Last page"
          >
            <ChevronsRight className="size-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}

export default DataTablePagination;
