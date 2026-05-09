import { useId } from 'react';
import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form';

import { Switch } from '@components/ui';
import { cn } from '@utils';

import { FormControl } from '@components/forms/form-control';
import { FormLabel } from '@components/forms/form-label';
import { FormMessage } from '@components/forms/form-message';

type FormSwitchProps<TFieldValues extends FieldValues = FieldValues> = {
  name: Path<TFieldValues>;
  control: Control<TFieldValues>;
  label?: string;
  required?: boolean;
  disabled?: boolean;
  containerClassName?: string;
  labelClassName?: string;
  errorClassName?: string;
};

function FormSwitch<TFieldValues extends FieldValues = FieldValues>({
  name,
  control,
  label,
  required,
  disabled,
  containerClassName,
  labelClassName,
  errorClassName,
}: FormSwitchProps<TFieldValues>) {
  const id = `${name}-${useId()}`;

  return (
    <Controller<TFieldValues>
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <FormControl
          className={cn('flex-row items-center justify-between', containerClassName)}
        >
          <FormLabel
            className={cn('cursor-pointer', labelClassName)}
            hidden={!label}
            error={error}
            htmlFor={id}
            required={required}
          >
            {label}
          </FormLabel>
          <div className="relative flex items-center gap-2">
            <Switch
              id={id}
              checked={Boolean(field.value)}
              onCheckedChange={field.onChange}
              disabled={disabled}
            />
            <FormMessage className={errorClassName} hidden={!error} error={error} />
          </div>
        </FormControl>
      )}
    />
  );
}

export default FormSwitch;
