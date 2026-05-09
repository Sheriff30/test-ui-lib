import { format } from 'date-fns';
import { Calendar as CalendarIcon } from 'lucide-react';
import { useId, useState } from 'react';
import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form';
import type { Matcher } from 'react-day-picker';

import {
  Button,
  Calendar,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@components/ui';
import { cn } from '@utils';

import { FormControl } from '@components/forms/form-control';
import { FormLabel } from '@components/forms/form-label';
import { FormMessage } from '@components/forms/form-message';

type FormDatePickerProps<TFieldValues extends FieldValues = FieldValues> = {
  name: Path<TFieldValues>;
  control: Control<TFieldValues>;
  label?: string;
  required?: boolean;
  disabled?: boolean | Matcher | Matcher[];
  placeholder?: string;
  dateFormat?: string;
  containerClassName?: string;
  labelClassName?: string;
  errorClassName?: string;
  className?: string;
};

function toDate(value: unknown): Date | undefined {
  if (!value) return undefined;
  if (value instanceof Date) return value;
  const parsed = new Date(value as string);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed;
}

function FormDatePicker<TFieldValues extends FieldValues = FieldValues>({
  name,
  control,
  label,
  required,
  disabled,
  placeholder = 'Pick a date',
  dateFormat = 'PPP',
  containerClassName,
  labelClassName,
  errorClassName,
  className,
}: FormDatePickerProps<TFieldValues>) {
  const id = `${name}-${useId()}`;
  const [open, setOpen] = useState(false);

  return (
    <Controller<TFieldValues>
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => {
        const value = toDate(field.value);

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
                    disabled={disabled === true}
                    className={cn(
                      'w-full justify-start text-start font-normal',
                      !value && 'text-muted-foreground',
                      error && 'border-destructive ps-8',
                      className,
                    )}
                  >
                    <CalendarIcon className="me-2 size-4" />
                    {value ? format(value, dateFormat) : placeholder}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={value}
                    onSelect={(next) => {
                      field.onChange(next ?? null);
                      setOpen(false);
                    }}
                    disabled={
                      typeof disabled === 'boolean' ? undefined : disabled
                    }
                    autoFocus
                  />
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

export default FormDatePicker;
