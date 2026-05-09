import { Check, PlusCircle, X } from 'lucide-react';
import type { Column } from '@tanstack/react-table';

import {
  Badge,
  Button,
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Separator,
} from '@components/ui';
import { cn } from '@utils';

import type { Option } from '@app-types';

type DataTableFacetedFilterProps<TData, TValue> = {
  column: Column<TData, TValue>;
  title?: string;
  options: Option[];
  multiple?: boolean;
};

function DataTableFacetedFilter<TData, TValue>({
  column,
  title,
  options,
  multiple = true,
}: DataTableFacetedFilterProps<TData, TValue>) {
  const facets = column.getFacetedUniqueValues();
  const selectedRaw = column.getFilterValue();
  const selectedValues = new Set(
    multiple
      ? (Array.isArray(selectedRaw) ? selectedRaw : []) as (string | number)[]
      : selectedRaw
        ? [selectedRaw as string | number]
        : [],
  );

  const handleSelect = (value: string | number) => {
    if (!multiple) {
      column.setFilterValue(selectedValues.has(value) ? undefined : value);
      return;
    }
    const next = new Set(selectedValues);
    if (next.has(value)) next.delete(value);
    else next.add(value);
    const arr = Array.from(next);
    column.setFilterValue(arr.length === 0 ? undefined : arr);
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm" className="h-8 border-dashed">
          <PlusCircle className="me-2 size-4" />
          {title}
          {selectedValues.size > 0 && (
            <>
              <Separator orientation="vertical" className="mx-2 h-4" />
              <Badge
                variant="secondary"
                className="rounded-sm px-1 font-normal lg:hidden"
              >
                {selectedValues.size}
              </Badge>
              <div className="hidden gap-1 lg:flex">
                {selectedValues.size > 2 ? (
                  <Badge
                    variant="secondary"
                    className="rounded-sm px-1 font-normal"
                  >
                    {selectedValues.size} selected
                  </Badge>
                ) : (
                  options
                    .filter((option) => selectedValues.has(option.value))
                    .map((option) => (
                      <Badge
                        key={option.value}
                        variant="secondary"
                        className="rounded-sm px-1 font-normal"
                      >
                        {option.label}
                      </Badge>
                    ))
                )}
              </div>
            </>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[220px] p-0" align="start">
        <Command>
          <CommandInput placeholder={title} />
          <CommandList>
            <CommandEmpty>No results.</CommandEmpty>
            <CommandGroup>
              {options.map((option) => {
                const isSelected = selectedValues.has(option.value);
                const Icon = option.icon;
                return (
                  <CommandItem
                    key={option.value}
                    onSelect={() => handleSelect(option.value)}
                  >
                    <div
                      className={cn(
                        'border-primary me-2 flex size-4 items-center justify-center rounded-sm border',
                        isSelected
                          ? 'bg-primary text-primary-foreground'
                          : 'opacity-50 [&_svg]:invisible',
                      )}
                    >
                      <Check className="size-3" />
                    </div>
                    {Icon && <Icon className="text-muted-foreground me-2 size-4" />}
                    <span>{option.label}</span>
                    {typeof option.count === 'number' && (
                      <span className="ms-auto text-xs">{option.count}</span>
                    )}
                    {!option.count && facets.size > 0 && (
                      <span className="ms-auto text-xs">
                        {facets.get(option.value) ?? 0}
                      </span>
                    )}
                  </CommandItem>
                );
              })}
            </CommandGroup>
            {selectedValues.size > 0 && (
              <>
                <CommandSeparator />
                <CommandGroup>
                  <CommandItem
                    onSelect={() => column.setFilterValue(undefined)}
                    className="justify-center text-center"
                  >
                    <X className="me-2 size-3.5" />
                    Clear filters
                  </CommandItem>
                </CommandGroup>
              </>
            )}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

export default DataTableFacetedFilter;
