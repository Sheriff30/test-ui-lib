import { Check, ChevronsUpDown } from 'lucide-react';
import { useId, useState } from 'react';
import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form';

import {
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

type FormComboboxProps<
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

function FormCombobox<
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
}: FormComboboxProps<TFieldValues, TOption>) {
  const id = `${name}-${useId()}`;
  const [open, setOpen] = useState(false);

  return (
    <Controller<TFieldValues>
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => {
        const selected = options.find(
          (o) => getOptionValue(o) === field.value,
        );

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
                      'w-full justify-between font-normal',
                      !selected && 'text-muted-foreground',
                      error && 'border-destructive ps-8',
                      className,
                    )}
                  >
                    {selected ? getOptionLabel(selected) : placeholder}
                    <ChevronsUpDown className="ms-2 size-4 opacity-50" />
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
                          const isSelected = field.value === value;
                          return (
                            <CommandItem
                              key={value}
                              value={getOptionLabel(option)}
                              onSelect={() => {
                                field.onChange(isSelected ? '' : value);
                                setOpen(false);
                              }}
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

export default FormCombobox;
