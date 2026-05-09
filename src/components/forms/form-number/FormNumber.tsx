import { useId } from 'react';
import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form';

import { Input } from '@components/ui';
import { cn } from '@utils';

import { FormControl } from '@components/forms/form-control';
import { FormLabel } from '@components/forms/form-label';
import { FormMessage } from '@components/forms/form-message';

type FormNumberProps<TFieldValues extends FieldValues = FieldValues> = {
  name: Path<TFieldValues>;
  control: Control<TFieldValues>;
  label?: string;
  required?: boolean;
  disabled?: boolean;
  min?: number;
  max?: number;
  step?: number;
  placeholder?: string;
  containerClassName?: string;
  labelClassName?: string;
  errorClassName?: string;
  className?: string;
};

function FormNumber<TFieldValues extends FieldValues = FieldValues>({
  name,
  control,
  label,
  required,
  disabled,
  min,
  max,
  step,
  placeholder,
  containerClassName,
  labelClassName,
  errorClassName,
  className,
}: FormNumberProps<TFieldValues>) {
  const id = `${name}-${useId()}`;

  return (
    <Controller<TFieldValues>
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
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
            <Input
              id={id}
              type="number"
              inputMode="numeric"
              value={field.value ?? ''}
              onChange={(event) => {
                const raw = event.target.value;
                field.onChange(raw === '' ? undefined : Number(raw));
              }}
              onBlur={field.onBlur}
              disabled={disabled}
              min={min}
              max={max}
              step={step}
              placeholder={placeholder}
              className={cn(error && 'border-destructive ps-8', className)}
            />
            <FormMessage className={errorClassName} hidden={!error} error={error} />
          </div>
        </FormControl>
      )}
    />
  );
}

export default FormNumber;
