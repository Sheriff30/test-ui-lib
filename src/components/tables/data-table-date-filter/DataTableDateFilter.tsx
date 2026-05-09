import { format } from 'date-fns';
import { Calendar as CalendarIcon, X } from 'lucide-react';
import type { Column } from '@tanstack/react-table';
import type { DateRange } from 'react-day-picker';

import {
  Button,
  Calendar,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Separator,
} from '@components/ui';

type DataTableDateFilterProps<TData, TValue> = {
  column: Column<TData, TValue>;
  title?: string;
  multiple?: boolean;
};

function isDateRange(value: unknown): value is DateRange {
  return Boolean(
    value &&
      typeof value === 'object' &&
      ('from' in (value as object) || 'to' in (value as object)),
  );
}

function DataTableDateFilter<TData, TValue>({
  column,
  title,
  multiple = true,
}: DataTableDateFilterProps<TData, TValue>) {
  const filterValue = column.getFilterValue();

  if (multiple) {
    const range = isDateRange(filterValue) ? filterValue : undefined;
    const display =
      range?.from && range?.to
        ? `${format(range.from, 'PP')} – ${format(range.to, 'PP')}`
        : range?.from
          ? format(range.from, 'PP')
          : null;

    return (
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline" size="sm" className="h-8 border-dashed">
            <CalendarIcon className="me-2 size-4" />
            {title}
            {display && (
              <>
                <Separator orientation="vertical" className="mx-2 h-4" />
                <span className="text-xs">{display}</span>
              </>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="range"
            selected={range}
            onSelect={(next) => column.setFilterValue(next ?? undefined)}
            numberOfMonths={2}
            autoFocus
          />
          {range && (
            <div className="border-border border-t p-2">
              <Button
                variant="ghost"
                size="sm"
                className="w-full"
                onClick={() => column.setFilterValue(undefined)}
              >
                <X className="me-2 size-3.5" />
                Clear
              </Button>
            </div>
          )}
        </PopoverContent>
      </Popover>
    );
  }

  const single = filterValue instanceof Date ? filterValue : undefined;
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm" className="h-8 border-dashed">
          <CalendarIcon className="me-2 size-4" />
          {title}
          {single && (
            <>
              <Separator orientation="vertical" className="mx-2 h-4" />
              <span className="text-xs">{format(single, 'PP')}</span>
            </>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          selected={single}
          onSelect={(next) => column.setFilterValue(next ?? undefined)}
          autoFocus
        />
      </PopoverContent>
    </Popover>
  );
}

export default DataTableDateFilter;
