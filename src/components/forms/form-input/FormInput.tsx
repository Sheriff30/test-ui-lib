import { useId, type ComponentProps } from 'react';
import { useController, useFormContext, type FieldValues } from 'react-hook-form';

import { Input } from '@components/ui';
import { cn } from '@utils';

import type { FieldBaseProps } from '@app-types';

import { FormControl } from '@components/forms/form-control';
import { FormLabel } from '@components/forms/form-label';
import { FormMessage } from '@components/forms/form-message';

type FormInputProps<TFieldValues extends FieldValues = FieldValues> = Omit<
  ComponentProps<typeof Input>,
  'name'
> &
  FieldBaseProps<TFieldValues>;

function FormInput<TFieldValues extends FieldValues = FieldValues>({
  name,
  label,
  required,
  containerClassName,
  labelClassName,
  errorClassName,
  className,
  ...props
}: FormInputProps<TFieldValues>) {
  const { register } = useFormContext<TFieldValues>();
  const {
    fieldState: { error },
  } = useController<TFieldValues>({ name });
  const id = `${name}-${useId()}`;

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
        <Input
          id={id}
          autoComplete="off"
          className={cn(error && 'border-destructive ps-8', className)}
          {...register(name)}
          {...props}
        />
        <FormMessage className={errorClassName} hidden={!error} error={error} />
      </div>
    </FormControl>
  );
}

export default FormInput;
