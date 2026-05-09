import { useId } from 'react';
import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form';

import { Slider } from '@components/ui';
import { cn } from '@utils';

import { FormControl } from '@components/forms/form-control';
import { FormLabel } from '@components/forms/form-label';
import { FormMessage } from '@components/forms/form-message';

type FormSliderProps<TFieldValues extends FieldValues = FieldValues> = {
  name: Path<TFieldValues>;
  control: Control<TFieldValues>;
  label?: string;
  required?: boolean;
  disabled?: boolean;
  min?: number;
  max?: number;
  step?: number;
  showValue?: boolean;
  containerClassName?: string;
  labelClassName?: string;
  errorClassName?: string;
  className?: string;
};

function FormSlider<TFieldValues extends FieldValues = FieldValues>({
  name,
  control,
  label,
  required,
  disabled,
  min = 0,
  max = 100,
  step = 1,
  showValue = true,
  containerClassName,
  labelClassName,
  errorClassName,
  className,
}: FormSliderProps<TFieldValues>) {
  const id = `${name}-${useId()}`;

  return (
    <Controller<TFieldValues>
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => {
        const numericValue =
          typeof field.value === 'number' ? field.value : (min as number);

        return (
          <FormControl className={containerClassName}>
            <div className="flex items-center justify-between">
              <FormLabel
                className={labelClassName}
                hidden={!label}
                error={error}
                htmlFor={id}
                required={required}
              >
                {label}
              </FormLabel>
              {showValue && (
                <span className="text-muted-foreground text-xs">
                  {numericValue}
                </span>
              )}
            </div>
            <div className="relative">
              <Slider
                id={id}
                value={[numericValue]}
                onValueChange={(values) => field.onChange(values[0])}
                disabled={disabled}
                min={min}
                max={max}
                step={step}
                className={cn(className)}
              />
              <FormMessage className={errorClassName} hidden={!error} error={error} />
            </div>
          </FormControl>
        );
      }}
    />
  );
}

export default FormSlider;
