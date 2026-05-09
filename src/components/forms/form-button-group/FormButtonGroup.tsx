import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form';

import { Button } from '@components/ui';
import { cn } from '@utils';

import { FormControl } from '@components/forms/form-control';
import { FormLabel } from '@components/forms/form-label';
import { FormMessage } from '@components/forms/form-message';

type ButtonOption = {
  label: string;
  value: string | number;
  disabled?: boolean;
};

type FormButtonGroupProps<TFieldValues extends FieldValues = FieldValues> = {
  name: Path<TFieldValues>;
  control: Control<TFieldValues>;
  options: ButtonOption[];
  label?: string;
  required?: boolean;
  disabled?: boolean;
  multiple?: boolean;
  containerClassName?: string;
  labelClassName?: string;
  errorClassName?: string;
  className?: string;
};

function FormButtonGroup<TFieldValues extends FieldValues = FieldValues>({
  name,
  control,
  options,
  label,
  required,
  disabled,
  multiple = false,
  containerClassName,
  labelClassName,
  errorClassName,
  className,
}: FormButtonGroupProps<TFieldValues>) {
  return (
    <Controller<TFieldValues>
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => {
        const isSelected = (value: string | number): boolean => {
          if (multiple) {
            return Array.isArray(field.value) && field.value.includes(value);
          }
          return field.value === value;
        };

        const toggle = (value: string | number) => {
          if (multiple) {
            const current = Array.isArray(field.value) ? [...field.value] : [];
            const idx = current.indexOf(value);
            if (idx >= 0) current.splice(idx, 1);
            else current.push(value);
            field.onChange(current);
          } else {
            field.onChange(value);
          }
        };

        return (
          <FormControl className={containerClassName}>
            <FormLabel
              className={labelClassName}
              hidden={!label}
              error={error}
              required={required}
            >
              {label}
            </FormLabel>
            <div
              role={multiple ? 'group' : 'radiogroup'}
              className={cn('flex flex-wrap gap-2', className)}
            >
              {options.map((option) => (
                <Button
                  key={String(option.value)}
                  type="button"
                  variant={isSelected(option.value) ? 'default' : 'outline'}
                  disabled={disabled || option.disabled}
                  onClick={() => toggle(option.value)}
                  aria-pressed={isSelected(option.value)}
                >
                  {option.label}
                </Button>
              ))}
            </div>
            <FormMessage className={errorClassName} hidden={!error} error={error} />
          </FormControl>
        );
      }}
    />
  );
}

export default FormButtonGroup;
