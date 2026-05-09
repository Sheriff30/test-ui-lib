import { useId } from 'react';
import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form';

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@components/ui';
import { cn } from '@utils';

import { FormControl } from '@components/forms/form-control';
import { FormLabel } from '@components/forms/form-label';
import { FormMessage } from '@components/forms/form-message';

type ValueType = 'flat' | 'contain';

type FormSelectProps<
  TFieldValues extends FieldValues = FieldValues,
  TOption = unknown,
> = {
  name: Path<TFieldValues>;
  control: Control<TFieldValues>;
  options: TOption[];
  getOptionValue: (option: TOption) => string;
  getOptionLabel: (option: TOption) => string;
  getOptionGroup?: (option: TOption) => string | undefined;
  optionMapper?: (option: TOption) => TOption;
  valueType?: ValueType;
  placeholder?: string;
  emptyText?: string;
  label?: string;
  required?: boolean;
  disabled?: boolean;
  containerClassName?: string;
  labelClassName?: string;
  errorClassName?: string;
  className?: string;
};

function FormSelect<
  TFieldValues extends FieldValues = FieldValues,
  TOption = unknown,
>({
  name,
  control,
  options,
  getOptionValue,
  getOptionLabel,
  getOptionGroup,
  optionMapper,
  valueType = 'flat',
  placeholder = 'Select…',
  emptyText = 'No options',
  label,
  required,
  disabled,
  containerClassName,
  labelClassName,
  errorClassName,
  className,
}: FormSelectProps<TFieldValues, TOption>) {
  const id = `${name}-${useId()}`;
  const mappedOptions = optionMapper ? options.map(optionMapper) : options;

  const groupedOptions = getOptionGroup
    ? mappedOptions.reduce<Record<string, TOption[]>>((acc, option) => {
        const group = getOptionGroup(option) ?? '';
        if (!acc[group]) acc[group] = [];
        acc[group].push(option);
        return acc;
      }, {})
    : null;

  return (
    <Controller<TFieldValues>
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => {
        const stringValue =
          valueType === 'contain' && field.value
            ? getOptionValue(field.value as TOption)
            : (field.value as string | undefined);

        const handleChange = (next: string) => {
          if (valueType === 'contain') {
            const found = mappedOptions.find((o) => getOptionValue(o) === next);
            field.onChange(found);
          } else {
            field.onChange(next);
          }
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
              <Select
                value={stringValue ?? ''}
                onValueChange={handleChange}
                disabled={disabled}
              >
                <SelectTrigger
                  id={id}
                  className={cn(
                    'w-full',
                    error && 'border-destructive ps-8',
                    className,
                  )}
                >
                  <SelectValue placeholder={placeholder} />
                </SelectTrigger>
                <SelectContent>
                  {mappedOptions.length === 0 && (
                    <div className="text-muted-foreground p-2 text-center text-sm">
                      {emptyText}
                    </div>
                  )}
                  {groupedOptions
                    ? Object.entries(groupedOptions).map(([group, items]) => (
                        <SelectGroup key={group}>
                          {group && <SelectLabel>{group}</SelectLabel>}
                          {items.map((option) => (
                            <SelectItem
                              key={getOptionValue(option)}
                              value={getOptionValue(option)}
                            >
                              {getOptionLabel(option)}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      ))
                    : mappedOptions.map((option) => (
                        <SelectItem
                          key={getOptionValue(option)}
                          value={getOptionValue(option)}
                        >
                          {getOptionLabel(option)}
                        </SelectItem>
                      ))}
                </SelectContent>
              </Select>
              <FormMessage
                className={errorClassName}
                hidden={!error}
                error={error}
              />
            </div>
          </FormControl>
        );
      }}
    />
  );
}

export default FormSelect;
