import { SlidersHorizontal, X } from 'lucide-react';
import type { Column } from '@tanstack/react-table';

import {
  Button,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Separator,
  Slider,
} from '@components/ui';

type DataTableSliderFilterProps<TData, TValue> = {
  column: Column<TData, TValue>;
  title?: string;
  range?: [number, number];
  unit?: string;
};

function readRange(value: unknown, fallback: [number, number]): [number, number] {
  if (Array.isArray(value) && value.length === 2 && value.every((v) => typeof v === 'number')) {
    return [value[0] as number, value[1] as number];
  }
  return fallback;
}

function DataTableSliderFilter<TData, TValue>({
  column,
  title,
  range = [0, 100],
  unit,
}: DataTableSliderFilterProps<TData, TValue>) {
  const [min, max] = range;
  const [current, currentMax] = readRange(column.getFilterValue(), range);
  const isActive = current !== min || currentMax !== max;

  const formatValue = (value: number) =>
    unit ? `${value} ${unit}` : String(value);

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm" className="h-8 border-dashed">
          <SlidersHorizontal className="me-2 size-4" />
          {title}
          {isActive && (
            <>
              <Separator orientation="vertical" className="mx-2 h-4" />
              <span className="text-xs">
                {formatValue(current)} – {formatValue(currentMax)}
              </span>
            </>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-72 p-3" align="start">
        <div className="flex flex-col gap-3">
          <Slider
            min={min}
            max={max}
            step={1}
            value={[current, currentMax]}
            onValueChange={(next) => column.setFilterValue(next as [number, number])}
          />
          <div className="text-muted-foreground flex items-center justify-between text-xs">
            <span>{formatValue(current)}</span>
            <span>{formatValue(currentMax)}</span>
          </div>
          {isActive && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => column.setFilterValue(undefined)}
            >
              <X className="me-2 size-3.5" />
              Clear
            </Button>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}

export default DataTableSliderFilter;
