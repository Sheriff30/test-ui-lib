import { format } from 'date-fns';
import { Calendar as CalendarIcon } from 'lucide-react';
import { useId, useState } from 'react';
import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form';
import type { DateRange, Matcher } from 'react-day-picker';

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

type FormDateRangeProps<TFieldValues extends FieldValues = FieldValues> = {
  name: Path<TFieldValues>;
  control: Control<TFieldValues>;
  label?: string;
  required?: boolean;
  disabled?: boolean | Matcher | Matcher[];
  placeholder?: string;
  numberOfMonths?: number;
  containerClassName?: string;
  labelClassName?: string;
  errorClassName?: string;
  className?: string;
};

function FormDateRange<TFieldValues extends FieldValues = FieldValues>({
  name,
  control,
  label,
  required,
  disabled,
  placeholder = 'Pick a date range',
  numberOfMonths = 2,
  containerClassName,
  labelClassName,
  errorClassName,
  className,
}: FormDateRangeProps<TFieldValues>) {
  const id = `${name}-${useId()}`;
  const [open, setOpen] = useState(false);

  return (
    <Controller<TFieldValues>
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => {
        const value = field.value as DateRange | undefined;
        const display =
          value?.from && value?.to
            ? `${format(value.from, 'PP')} – ${format(value.to, 'PP')}`
            : value?.from
              ? format(value.from, 'PP')
              : null;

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
                      !display && 'text-muted-foreground',
                      error && 'border-destructive ps-8',
                      className,
                    )}
                  >
                    <CalendarIcon className="me-2 size-4" />
                    {display ?? placeholder}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="range"
                    selected={value}
                    onSelect={(next) => field.onChange(next ?? null)}
                    numberOfMonths={numberOfMonths}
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

export default FormDateRange;
