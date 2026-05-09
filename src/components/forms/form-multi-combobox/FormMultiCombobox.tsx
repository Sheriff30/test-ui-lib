import { Check, ChevronsUpDown, X } from 'lucide-react';
import { useId, useState } from 'react';
import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form';

import {
  Badge,
  Button,
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@components/ui';
import { cn } from '@utils';

import { FormControl } from '@components/forms/form-control';
import { FormLabel } from '@components/forms/form-label';
import { FormMessage } from '@components/forms/form-message';

type FormMultiComboboxProps<
  TFieldValues extends FieldValues = FieldValues,
  TOption = unknown,
> = {
  name: Path<TFieldValues>;
  control: Control<TFieldValues>;
  options: TOption[];
  getOptionValue: (option: TOption) => string;
  getOptionLabel: (option: TOption) => string;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  label?: string;
  required?: boolean;
  disabled?: boolean;
  containerClassName?: string;
  labelClassName?: string;
  errorClassName?: string;
  className?: string;
};

function FormMultiCombobox<
  TFieldValues extends FieldValues = FieldValues,
  TOption = unknown,
>({
  name,
  control,
  options,
  getOptionValue,
  getOptionLabel,
  placeholder = 'Select…',
  searchPlaceholder = 'Search…',
  emptyText = 'No results',
  label,
  required,
  disabled,
  containerClassName,
  labelClassName,
  errorClassName,
  className,
}: FormMultiComboboxProps<TFieldValues, TOption>) {
  const id = `${name}-${useId()}`;
  const [open, setOpen] = useState(false);

  return (
    <Controller<TFieldValues>
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => {
        const values: string[] = Array.isArray(field.value) ? field.value : [];

        const toggle = (next: string) => {
          const idx = values.indexOf(next);
          const result = [...values];
          if (idx >= 0) result.splice(idx, 1);
          else result.push(next);
          field.onChange(result);
        };

        const remove = (next: string) => {
          field.onChange(values.filter((v) => v !== next));
        };

        return (
          <FormControl className={containerClassName}>
            <FormLabel
              className={labelClassName}
              hidden={!label}
              error={error}
              htmlFor={id}
              required={required}
            >
              {label}
            </FormLabel>
            <div className="relative">
              <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                  <Button
                    id={id}
                    type="button"
                    variant="outline"
                    role="combobox"
                    aria-expanded={open}
                    disabled={disabled}
                    className={cn(
                      'h-auto min-h-9 w-full justify-between font-normal',
                      values.length === 0 && 'text-muted-foreground',
                      error && 'border-destructive ps-8',
                      className,
                    )}
                  >
                    <div className="flex flex-wrap items-center gap-1">
                      {values.length === 0 && placeholder}
                      {values.map((v) => {
                        const opt = options.find((o) => getOptionValue(o) === v);
                        return (
                          <Badge key={v} variant="secondary" className="gap-1">
                            {opt ? getOptionLabel(opt) : v}
                            <span
                              role="button"
                              tabIndex={0}
                              onClick={(event) => {
                                event.stopPropagation();
                                remove(v);
                              }}
                              onKeyDown={(event) => {
                                if (event.key === 'Enter' || event.key === ' ') {
                                  event.stopPropagation();
                                  remove(v);
                                }
                              }}
                              className="hover:text-destructive"
                            >
                              <X className="size-3" />
                            </span>
                          </Badge>
                        );
                      })}
                    </div>
                    <ChevronsUpDown className="ms-2 size-4 shrink-0 opacity-50" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-[--radix-popover-trigger-width] p-0" align="start">
                  <Command>
                    <CommandInput placeholder={searchPlaceholder} />
                    <CommandList>
                      <CommandEmpty>{emptyText}</CommandEmpty>
                      <CommandGroup>
                        {options.map((option) => {
                          const value = getOptionValue(option);
                          const isSelected = values.includes(value);
                          return (
                            <CommandItem
                              key={value}
                              value={getOptionLabel(option)}
                              onSelect={() => toggle(value)}
                            >
                              <Check
                                className={cn(
                                  'me-2 size-4',
                                  isSelected ? 'opacity-100' : 'opacity-0',
                                )}
                              />
                              {getOptionLabel(option)}
                            </CommandItem>
                          );
                        })}
                      </CommandGroup>
                    </CommandList>
                  </Command>
                </PopoverContent>
              </Popover>
              <FormMessage className={errorClassName} hidden={!error} error={error} />
            </div>
          </FormControl>
        );
      }}
    />
  );
}

export default FormMultiCombobox;
