import { useId } from 'react';
import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form';

import { Checkbox } from '@components/ui';
import { cn } from '@utils';

import { FormControl } from '@components/forms/form-control';
import { FormLabel } from '@components/forms/form-label';
import { FormMessage } from '@components/forms/form-message';

type FormCheckboxProps<TFieldValues extends FieldValues = FieldValues> = {
  name: Path<TFieldValues>;
  control: Control<TFieldValues>;
  label?: string;
  required?: boolean;
  disabled?: boolean;
  containerClassName?: string;
  labelClassName?: string;
  errorClassName?: string;
  className?: string;
};

function FormCheckbox<TFieldValues extends FieldValues = FieldValues>({
  name,
  control,
  label,
  required,
  disabled,
  containerClassName,
  labelClassName,
  errorClassName,
  className,
}: FormCheckboxProps<TFieldValues>) {
  const id = `${name}-${useId()}`;

  return (
    <Controller<TFieldValues>
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <FormControl
          className={cn('flex-row items-center gap-2', containerClassName)}
        >
          <Checkbox
            id={id}
            checked={Boolean(field.value)}
            onCheckedChange={(checked) => field.onChange(checked === true)}
            disabled={disabled}
            className={className}
          />
          <FormLabel
            className={cn('cursor-pointer', labelClassName)}
            hidden={!label}
            error={error}
            htmlFor={id}
            required={required}
          >
            {label}
          </FormLabel>
          <FormMessage className={errorClassName} hidden={!error} error={error} />
        </FormControl>
      )}
    />
  );
}

export default FormCheckbox;
