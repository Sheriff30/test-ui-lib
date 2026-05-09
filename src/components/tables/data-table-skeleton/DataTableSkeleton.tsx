import type { FC } from 'react';

import { Skeleton } from '@components/ui';
import { cn } from '@utils';

type DataTableSkeletonProps = {
  columnCount: number;
  rowCount?: number;
  filterCount?: number;
  withViewOptions?: boolean;
  withPagination?: boolean;
  className?: string;
};

const DataTableSkeleton: FC<DataTableSkeletonProps> = ({
  columnCount,
  rowCount = 10,
  filterCount = 0,
  withViewOptions = true,
  withPagination = true,
  className,
}) => {
  return (
    <div
      className={cn(
        'flex w-full flex-col gap-3 overflow-auto',
        className,
      )}
    >
      <div className="flex items-center gap-2">
        <Skeleton className="h-8 w-64" />
        {Array.from({ length: filterCount }).map((_, i) => (
          <Skeleton key={`filter-${i}`} className="h-8 w-28" />
        ))}
        {withViewOptions && <Skeleton className="ms-auto h-8 w-24" />}
      </div>

      <div className="border-border bg-card overflow-hidden rounded-xl border">
        <div className="border-border flex items-center gap-2 border-b p-2">
          {Array.from({ length: columnCount }).map((_, i) => (
            <Skeleton key={`head-${i}`} className="h-6 flex-1" />
          ))}
        </div>
        <div className="flex flex-col gap-2 p-2">
          {Array.from({ length: rowCount }).map((_, r) => (
            <div key={`row-${r}`} className="flex items-center gap-2">
              {Array.from({ length: columnCount }).map((_, c) => (
                <Skeleton key={`cell-${r}-${c}`} className="h-6 flex-1" />
              ))}
            </div>
          ))}
        </div>
      </div>

      {withPagination && (
        <div className="flex items-center justify-between gap-2">
          <Skeleton className="h-6 w-32" />
          <Skeleton className="h-8 w-64" />
        </div>
      )}
    </div>
  );
};

export default DataTableSkeleton;
